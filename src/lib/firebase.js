import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore'

const env = import.meta.env
const envConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}

// Lokal ishda sozlama .env.local dan, Firebase Hosting'da esa shu manzildan olinadi.
async function loadConfig() {
  if (envConfig.apiKey) return envConfig
  const res = await fetch('/__/firebase/init.json')
  if (!res.headers.get('content-type')?.includes('json')) return null
  return res.json()
}

// Sozlama topilmasa null: sayt loginsiz ishlayveradi.
export async function connect() {
  const config = await loadConfig()
  if (!config) return null
  const app = initializeApp(config)
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({ prompt: 'select_account' })
  return {
    auth: getAuth(app),
    provider,
    // Internet uzilsa ham progress yo'qolmaydi, aloqa tiklanganda yuboriladi
    db: initializeFirestore(app, {
      localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    }),
  }
}
