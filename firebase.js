import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCqUmw-0G82PT4jcOSjlECMhWjgpegDISo",
  authDomain: "fir-48367.firebaseapp.com",
  databaseURL: "https://fir-48367-default-rtdb.firebaseio.com",
  projectId: "fir-48367",
  storageBucket: "fir-48367.firebasestorage.app",
  messagingSenderId: "78138785435",
  appId: "1:78138785435:web:8b053a2dcc88af2fea103e"
};

const app = initializeApp(firebaseConfig);
let db = getDatabase(app);


export default db