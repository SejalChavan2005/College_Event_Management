// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";
import {
  getAuth,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZj2Kk0z1cBYrZxUXtumncAQ4ZT_aO6MM",
  authDomain: "collage-event-management-75f1b.firebaseapp.com",
  projectId: "collage-event-management-75f1b",
  storageBucket: "collage-event-management-75f1b.appspot.com",
  messagingSenderId: "460151762949",
  appId: "1:460151762949:web:29d482bfc9b7905e2f2c6c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// DOM Elements
const form = document.querySelector("form");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const rollField = document.getElementById("rollno");
const classField = document.getElementById("class");
const branchField = document.getElementById("branch");
const eventField = document.getElementById("event"); // 💡 Updated

// Auto-fill name, email, phone for logged-in users
onAuthStateChanged(auth, async (user) => {
  if (user) {
    emailField.value = user.email;
    emailField.disabled = true;

    try {
      const userDocRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(userDocRef);

      if (docSnap.exists()) {
        const userData = docSnap.data();
        nameField.value = userData.name || "";
        nameField.disabled = true;

        phoneField.value = userData.phone || "";
        phoneField.disabled = true;
      } else {
        console.log("No user data found in Firestore.");
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  }
});

// Handle form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const event = eventField.value;

    const registrationData = {
      name: nameField.value,
      email: emailField.value,
      phone: phoneField.value,
      rollno: rollField.value,
      class: classField.value,
      branch: branchField.value,
      event: event, // ✨ Changed from sport to event
      timestamp: new Date().toISOString()
    };

    await addDoc(collection(db, "event_registrations"), registrationData);

    alert(`🎉 Successfully registered for ${event}!`);
    form.reset();
  } catch (error) {
    console.error("Error registering for event:", error);
    alert("Oops! Something went wrong. Please try again.");
  }
});
