// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAIm_64MeDRbtD4B-rHsDl3E7jWt879BCY",
  authDomain: "setapat-25a80.firebaseapp.com",
  projectId: "setapat-25a80",
  storageBucket: "setapat-25a80.appspot.com",
  messagingSenderId: "129057034112",
  appId: "1:129057034112:web:c3f8a41406679e0c837b65",
  measurementId: "G-RBZJJVY3QG",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const storage = getStorage(app);
