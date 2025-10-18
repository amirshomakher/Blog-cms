import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAodAcQATv_zGsRKFpytAELbM8Kh6UshQc",
  authDomain: "blog-cms-c0537.firebaseapp.com",
  projectId: "blog-cms-c0537",
  storageBucket: "blog-cms-c0537.firebasestorage.app",
  messagingSenderId: "684365363509",
  appId: "1:684365363509:web:5a93b9ea3566fa2312747c"
};


const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;