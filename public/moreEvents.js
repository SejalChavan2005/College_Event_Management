// Select the container to display events
const eventGrid = document.getElementById("moreEventGrid");

// Retrieve events from sessionStorage (set in afterLogin.js)
const remainingEvents = JSON.parse(sessionStorage.getItem("remainingEvents")) || [];

// Function to render events as cards
function renderMoreEvents(events) {
  eventGrid.innerHTML = ""; // Clear previous content

  if (events.length === 0) {
    eventGrid.innerHTML = "<p style='text-align:center;'>No more events to display.</p>";
    return;
  }

  events.forEach(event => {
    const card = document.createElement("div");
    card.className = "event-card";

    card.innerHTML = `
  <img src="${event.imageURL || 'images/default-event.jpg'}" alt="Event Image" />
  <h4>${event.title || 'Untitled Event'}</h4>
  <p>📅 ${event.date || 'Date TBD'}</p>
  <p>📍 ${event.location || 'Location Unknown'}</p>
  <button class="register-btn" onclick="location.href='register.html'">Register</button>
`;


    eventGrid.appendChild(card);
  });
}

// On page load, render the events
document.addEventListener("DOMContentLoaded", () => {
  renderMoreEvents(remainingEvents);
});
