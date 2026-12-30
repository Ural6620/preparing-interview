// Mini interview yozuvlari shu qurilmada (IndexedDB) saqlanadi, har akkaunt uchun alohida.
const GUEST = 'guest'
let dbPromise = null
let adopting = Promise.resolve()

const wait = (req) =>
  new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })

function open() {
  if (!dbPromise) {
    const req = indexedDB.open('english-java', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('interviews', { keyPath: 'id' })
    dbPromise = wait(req)
    dbPromise.catch(() => (dbPromise = null))
  }
  return dbPromise
}
const store = async (mode) => (await open()).transaction('interviews', mode).objectStore('interviews')

// session: { id, level, date, items: [{ q, blob, sec }] }
export const saveSession = async (session, uid) => wait((await store('readwrite')).put({ ...session, owner: uid || GUEST }))
export const removeSession = async (id) => wait((await store('readwrite')).delete(id))

export async function listSessions(uid) {
  await adopting
  const all = await wait((await store('readonly')).getAll())
  return all.filter((s) => s.owner === (uid || GUEST)).sort((a, b) => b.date - a.date)
}

// Kirmasdan qilingan yozuvlar ham progress kabi akkauntga o'tadi
export function adoptSessions(uid) {
  adopting = listSessions()
    .then((list) => Promise.all(list.map((s) => saveSession(s, uid))))
    .catch((e) => console.error(e))
  return adopting
}
