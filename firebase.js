import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBUJB-502kg_qZzGZ6CLxC9zQdAzjVa_mE",
  authDomain: "portfolio-f108e.firebaseapp.com",
  projectId: "portfolio-f108e",
  storageBucket: "portfolio-f108e.firebasestorage.app",
  messagingSenderId: "870923584097",
  appId: "1:870923584097:web:f04eef3d6200b5cf40a020",
  measurementId: "G-MZJWWJPCS8"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);