// Import Firebase modules using modular imports (for Firebase v9 and above)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";
import { getFirestore, setDoc, doc, getDoc } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// Firebase Configuration (ensure the correct API key is used)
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

// Google Sign-In Logic
const googleProvider = new GoogleAuthProvider();
document.getElementById("googleSignInBtn").addEventListener("click", () => {
  signInWithPopup(auth, googleProvider)
    .then((result) => {
      const user = result.user;

      const userDocRef = doc(db, "users", user.uid);
      getDoc(userDocRef).then((docSnapshot) => {
        if (docSnapshot.exists()) {
          // If user already exists, no need to ask for role again
          window.location.href = "AfterLogin.html";
        } else {
          // If user doesn't exist, prompt them to select a role
          alert("Please select your role!");

          // Store the user's details with a default role (e.g., "Student")
          setDoc(userDocRef, {
            uid: user.uid,
            name: user.displayName,
            email: user.email,
            role: "Student",  // Default role
          }).then(() => {
            window.location.href = "AfterLogin.html";
          });
        }
      });
    })
    .catch((error) => {
      console.error("Google Sign-In Error:", error.message);
      alert("Google Sign-In Error: " + error.message);
    });
});

// Regular Sign-Up Logic
document.querySelector("#signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const Cpassword = document.getElementById("Cpassword").value;
  const role = document.getElementById("role").value;

  if (password !== Cpassword) {
    alert("Passwords do not match");
    return;
  }

  if (!name || !email || !password || !Cpassword || !role) {
    alert("All fields are required");
    return;
  }

  try {
    // Create a user with email and password
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save user details to Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name: name,
      email: email,
      role: role,
    });

    alert("User registered successfully");
    window.location.href = "index.html";
    document.querySelector("#signupForm").reset();
  } catch (error) {
    console.error("Error:", error.message);
    alert(`Error: ${error.message}`);
  }
});
