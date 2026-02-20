import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// Firebase configuration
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
const db = getFirestore(app);

// Add Event Form Submission
document.getElementById("eventForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  // Get form data
  const imageURL = document.getElementById("imageURL").value;
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const date = document.getElementById("date").value;
  const location = document.getElementById("location").value;

  try {
    const eventsCollectionRef = collection(db, "events");

    await addDoc(eventsCollectionRef, {
      imageURL,
      title,
      description,
      date,
      location
    });

    // Optional success message before redirect
    document.getElementById("message").innerText = "Event added successfully! Redirecting...";

    // Wait a moment for user to read the message
    setTimeout(() => {
      window.location.href = "admin.html";
    }, 1500); // 1.5 seconds delay before redirect
  } catch (error) {
    document.getElementById("message").innerText = "Error: " + error.message;
  }
});
