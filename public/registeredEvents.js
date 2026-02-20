import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import { getFirestore, collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";

// Firebase Config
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

// Get container for registered events list
const container = document.getElementById("registeredList");

// Function to render registered events
function renderRegisteredEvents(events) {
    console.log("Rendering events:", events); // Debug log

    if (events.length === 0) {
        container.innerHTML = "<p>You haven't registered for any events yet.</p>";
        return;
    }

    events.forEach(event => {
        // Handle missing or undefined event properties gracefully
        const eventName = event.event || "Event Name Not Available";
        const eventTimestamp = event.timestamp || "Date Not Available"; // Assuming timestamp is available
        // Assuming location is available
        const eventClass = event.class || "Class Not Provided";
        const eventBranch = event.branch || "Branch Not Provided";
        const eventPhone = event.phone || "Phone Not Provided";
        const eventRollno = event.rollno || "Roll No. Not Provided";
        const eventEmail = event.email || "Email Not Provided";

        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <h3>${eventName}</h3>
            <p>📅 ${new Date(eventTimestamp).toLocaleDateString()}</p>  <!-- Format the date nicely -->
            
            <p><strong>Class:</strong> ${eventClass}</p>
            <p><strong>Branch:</strong> ${eventBranch}</p>
            <p><strong>Roll No:</strong> ${eventRollno}</p>
            <p><strong>Email:</strong> ${eventEmail}</p>
            <p><strong>Phone:</strong> ${eventPhone}</p>
        `;

        container.appendChild(card);
    });
}

// Function to load registered events for a user
function loadRegisteredEvents(userId) {
    console.log("Loading registered events for user:", userId); // Debug log

    // Reference to the "event_registrations" collection
    const eventsRef = collection(db, "event_registrations");

    // Query to get events for the logged-in user (filtered by userId)
    const eventsQuery = query(eventsRef, where("email", "==", userId));

    getDocs(eventsQuery)
        .then(snapshot => {
            if (snapshot.empty) {
                console.log("No registered events found for this user."); // Debug log
            }

            const events = snapshot.docs.map(doc => doc.data());
            renderRegisteredEvents(events);
        })
        .catch(error => {
            console.error("Error fetching registered events:", error);
            container.innerHTML = "<p>Error loading events. Try again later.</p>";
        });
}

// Check user authentication state
onAuthStateChanged(auth, user => {
    console.log("Auth state changed:", user); // Debug log

    if (user) {
        // Load events for the logged-in user
        loadRegisteredEvents(user.email);  // We now use the user's email as the unique identifier
    } else {
        container.innerHTML = "<p>Please log in to view your registered events.</p>";
    }
});
