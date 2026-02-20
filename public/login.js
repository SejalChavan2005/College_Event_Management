import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// 🔐 Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDZj2Kk0z1cBYrZxUXtumncAQ4ZT_aO6MM",
  authDomain: "collage-event-management-75f1b.firebaseapp.com",
  projectId: "collage-event-management-75f1b",
  storageBucket: "collage-event-management-75f1b.appspot.com",
  messagingSenderId: "460151762949",
  appId: "1:460151762949:web:29d482bfc9b7905e2f2c6c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// ✅ Handle Email/Password Login
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userDoc = await getDoc(doc(db, "users", user.uid));

    if (userDoc.exists()) {
      const role = userDoc.data().role;

      console.log("Email login → role:", role);

      if (role === "Admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "AfterLogin.html";
      }
    } else {
      alert("User role not found in database.");
    }
  } catch (error) {
    console.error("Email login error:", error.message);
    alert("Login failed: " + error.message);
  }
});

// ✅ Handle Google Login
document.getElementById("googleSignInBtn").addEventListener("click", async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const userDocRef = doc(db, "users", user.uid);
    const userDocSnap = await getDoc(userDocRef);

    if (userDocSnap.exists()) {
      const role = userDocSnap.data().role;

      console.log("Google login → role:", role);

      if (role === "Admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "AfterLogin.html";
      }
    } else {
      alert("This Google account is not registered. Please sign up first.");
      // Optionally redirect to sign-up
      // window.location.href = "signUp.html";
    }
  } catch (error) {
    console.error("Google Sign-In Error:", error.message);
    alert("Google Sign-In failed: " + error.message);
  }
});
