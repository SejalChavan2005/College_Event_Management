import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// Firebase config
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

// DOM Elements
const eventGrid = document.getElementById("eventGrid");
const searchInput = document.getElementById("searchInput");
const moreEventsBtn = document.getElementById("moreEventsBtn");

let allEvents = [];

// Predefined Events
const predefinedEvents = [
  {
    title: "Cultural Fest",
    date: "March 2026",
    location: "Cultural Club",
    imageURL: "images/event3.jpg",
    form: "register.html"
  },
  {
    title: "Tech Fest",
    date: "March 2026",
    location: "BVCOEW",
    imageURL: "images/event10.jpg",
    form: "register.html"
  },
  {
    title: "Sports",
    date: "March 2026",
    location: "BVCOEW",
    imageURL: "images/event5.jpg",
    form: "register.html"
  }
];

// Load events from Firestore
async function loadEvents() {
  const eventsRef = collection(db, "events");

  try {
    const snapshot = await getDocs(eventsRef);
    allEvents = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      form: "register.html"
    }));

    const combined = [...predefinedEvents, ...allEvents];
    renderEvents(combined.slice(0, 3));
    sessionStorage.setItem("remainingEvents", JSON.stringify(combined.slice(3)));
  } catch (error) {
    console.error("Error loading events:", error);
    eventGrid.innerHTML = "<p>Error loading events. Please try again later.</p>";
  }
}

// Render event cards
function renderEvents(events) {
  eventGrid.innerHTML = "";
  events.forEach(event => {
    const card = createEventCard(event);
    eventGrid.appendChild(card);
  });
}

// Create card
function createEventCard(event) {
  const card = document.createElement("div");
  card.className = "event-card";
  card.innerHTML = `
    <img src="${event.imageURL || 'images/default-event.jpg'}" alt="Event Image">
    <h4>${event.title}</h4>
    <p>📅 ${event.date}</p>
    <p>Organized by <span>${event.location}</span></p>
    <button onclick="location.href='${event.form}'">Register</button>
  `;
  return card;
}

// Search
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();
  const combined = [...predefinedEvents, ...allEvents];

  const filtered = combined.filter(event =>
    event.title?.toLowerCase().includes(keyword) ||
    event.location?.toLowerCase().includes(keyword)
  );

  renderEvents(filtered.slice(0, 3));
  sessionStorage.setItem("remainingEvents", JSON.stringify(filtered.slice(3)));
});

// More Events Button
moreEventsBtn.addEventListener("click", () => {
  window.location.href = "moreEvents.html";
});

// Initial Load
loadEvents();
