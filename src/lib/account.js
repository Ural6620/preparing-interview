import { reactive } from 'vue'
import { attachCloud, detachCloud } from './progress.js'
import { adoptSessions } from './recordings.js'

const HINT = 'english-java:signed-in'
const hint = {
  get: () => {
    try {
      return !!localStorage.getItem(HINT)
    } catch {
      return false
    }
  },
  set: (on) => {
    try {
      if (on) localStorage.setItem(HINT, '1')
      else localStorage.removeItem(HINT)
    } catch {
      // brauzer xotirasi yopiq: faqat yuklanish belgisi ko'rinmaydi
    }
  },
}

const ERRORS = {
  'auth/popup-closed-by-user': '',
  'auth/cancelled-popup-request': '',
  'auth/popup-blocked': "Brauzer kirish oynasini to'sib qo'ydi. Ruxsat bering yoki saytni Chrome/Safari'da oching.",
  'auth/network-request-failed': "Internet aloqasi yo'q. Qayta urinib ko'ring.",
  'auth/unauthorized-domain': "Bu domenga kirish uchun Firebase'da ruxsat berilmagan (Authentication → Settings → Authorized domains).",
}

export const account = reactive({
  available: false, // Firebase ulandi, kirish mumkin
  loading: hint.get(), // oldin kirgan odamning progressi kelguncha kutamiz
  busy: false,
  user: null,
  error: '',
})

let fb = null
let sdk = null
let unsubscribe = null

export async function initAccount() {
  // Aloqa sekin bo'lsa ham dars ochilsin; keyin kelgan progress baribir birlashtiriladi
  setTimeout(() => (account.loading = false), 5000)
  try {
    const [{ connect }, auth, store] = await Promise.all([
      import('./firebase.js'),
      import('firebase/auth'),
      import('firebase/firestore'),
    ])
    fb = await connect()
    if (!fb) return (account.loading = false)
    sdk = { ...auth, ...store }
    account.available = true
    sdk.onAuthStateChanged(fb.auth, onUser)
  } catch (e) {
    console.error(e)
    account.loading = false
  }
}

function onUser(user) {
  unsubscribe?.()
  unsubscribe = null
  detachCloud()
  hint.set(!!user)
  if (user) adoptSessions(user.uid)
  account.user = user && { uid: user.uid, name: user.displayName || user.email, photo: user.photoURL }
  if (!user) return (account.loading = false)

  const ref = sdk.doc(fb.db, 'users', user.uid)
  const fail = (e) => {
    console.error(e)
    account.error = "Progress akkauntga saqlanmadi. Sahifani yangilab ko'ring."
    account.loading = false
  }
  const write = (data) =>
    sdk.setDoc(ref, { ...data, updatedAt: sdk.serverTimestamp() }, { merge: true }).catch((e) => {
      fail(e)
      throw e
    })
  const cloud = attachCloud((lessons) => write({ lessons }))
  unsubscribe = sdk.onSnapshot(
    ref,
    (snap) => {
      cloud.receive(snap.data()?.lessons || {}, !snap.metadata.fromCache)
      const known = !snap.metadata.fromCache
      // Bo'sh hujjat ham yaratiladi: keshda bo'lsa, keyingi safar sahifa serverni kutmasdan ochiladi
      if (known && !snap.exists()) write({}).catch(() => {})
      if (known || snap.exists()) account.loading = false
    },
    fail,
  )
}

export async function login() {
  account.error = ''
  account.busy = true
  try {
    await sdk.signInWithPopup(fb.auth, fb.provider)
  } catch (e) {
    account.error = ERRORS[e.code] ?? `Kirib bo'lmadi: ${e.code || e.message}`
  } finally {
    account.busy = false
  }
}

export function logout() {
  account.error = ''
  return sdk.signOut(fb.auth)
}
