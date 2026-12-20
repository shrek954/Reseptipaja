import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyD-MfGlCfFOmI9gQQSZ9AdcZBhDEHgSMpo',
  authDomain: 'reseptipaja.firebaseapp.com',
  projectId: 'reseptipaja',
  storageBucket: 'reseptipaja.firebasestorage.app',
  messagingSenderId: '141855618432',
  appId: '1:141855618432:web:078a67e001e94e11a3bd65'
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)