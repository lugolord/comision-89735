import { initializeApp } from "firebase/app"

const firebaseConfig = {
  apiKey: "AIzaSyDOQNYQkZio0ZySfD75hD5Eh7apiQrgnjs",
  authDomain: "mercado-simple-db.firebaseapp.com",
  projectId: "mercado-simple-db",
  storageBucket: "mercado-simple-db.firebasestorage.app",
  messagingSenderId: "828949560681",
  appId: "1:828949560681:web:5507f57533768957c611f8",
  measurementId: "G-YF3HGHZJCN"
}

export const app = initializeApp(firebaseConfig)
