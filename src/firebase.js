// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAPSLe0lFHhh4n5njnDYXZGwKUUAT1ZJGE",
    authDomain: "user-f29af.firebaseapp.com",
    projectId: "user-f29af",
    storageBucket: "user-f29af.firebasestorage.app",
    messagingSenderId: "489838154524",
    appId: "1:489838154524:web:cd7cfa89b67d7ea6a7a0d9",
    measurementId: "G-4GDLKYGPLJ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export Auth
export const auth = getAuth(app);
