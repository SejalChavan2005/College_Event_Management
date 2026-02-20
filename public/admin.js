import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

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

// Redirect to Add Event page
document.getElementById("addEventBtn").addEventListener("click", () => {
  window.location.href = "addEvent.html";
});

// Download filtered registration list
document.getElementById("downloadBtn").addEventListener("click", async () => {
  const keyword = document.getElementById("filterInputDownload").value.trim().toLowerCase();

  if (!keyword) {
    alert("Please enter a keyword like 'dance', 'sports', or 'all'.");
    return;
  }

  try {
    const eventRef = collection(db, "event_registrations");
    const snapshot = await getDocs(eventRef);

    if (snapshot.empty) {
      alert("No registrations found.");
      return;
    }

    const allData = snapshot.docs
      .map(doc => doc.data())
      .filter(data => {
        if (keyword === "all") return true;
        return data.event?.toLowerCase().includes(keyword);
      });

    if (allData.length === 0) {
      alert("No registrations match the entered keyword.");
      return;
    }

    const allKeys = new Set();
    allData.forEach(data => {
      Object.keys(data).forEach(key => allKeys.add(key));
    });

    const headers = Array.from(allKeys);
    let csvContent = headers.join(",") + "\n";

    allData.forEach(data => {
      const row = headers.map(key => {
        const value = data[key];
        return typeof value === "string" && (value.includes(",") || value.includes("\""))
          ? `"${value.replace(/"/g, '""')}"` 
          : value !== undefined ? value : "";
      });
      csvContent += row.join(",") + "\n";
    });

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `registrations_filtered_by_${keyword}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    alert(`Download complete! ${allData.length} entries found for "${keyword}" ✅`);
  } catch (error) {
    console.error("Error exporting registrations:", error);
    alert("Oops! Something went wrong while downloading the data.");
  }
});

// Delete registrations by keyword
document.getElementById("deleteBtn").addEventListener("click", async () => {
  const keyword = document.getElementById("filterInputDelete").value.trim().toLowerCase();

  if (!keyword) {
    alert("Please enter an event keyword like 'dance', 'sports', etc.");
    return;
  }

  const confirmation = confirm(`Are you sure you want to delete all registrations for the event: "${keyword}"? This cannot be undone.`);

  if (!confirmation) return;

  try {
    const eventRef = collection(db, "event_registrations");
    const snapshot = await getDocs(eventRef);

    const docsToDelete = snapshot.docs.filter(docSnap => {
      const data = docSnap.data();
      return data.event?.toLowerCase().includes(keyword);
    });

    if (docsToDelete.length === 0) {
      alert(`No registrations found for "${keyword}".`);
      return;
    }

    const deletionPromises = docsToDelete.map(docSnap =>
      deleteDoc(doc(db, "event_registrations", docSnap.id))
    );

    await Promise.all(deletionPromises);

    alert(`Deleted ${docsToDelete.length} registration(s) for event "${keyword}" 🗑️`);
  } catch (error) {
    console.error("Error deleting registrations:", error);
    alert("Something went wrong while deleting. Please try again.");
  }
});

// Delete Event by keyword
// Delete Event by keyword
document.getElementById("deleteEventBtn").addEventListener("click", async () => {
  const keyword = document.getElementById("filterInputDeleteEvent").value.trim().toLowerCase();

  if (!keyword) {
    alert("Please enter an event keyword to delete (e.g. dance, sports).");
    return;
  }

  const confirmDelete = confirm(`Are you sure you want to delete ALL events with keyword: "${keyword}"? This action is irreversible!`);

  if (!confirmDelete) return;

  try {
    const eventCollectionRef = collection(db, "events");
    const snapshot = await getDocs(eventCollectionRef);

    const matchingEvents = snapshot.docs.filter(docSnap => {
      const data = docSnap.data();
      return data.title?.toLowerCase().includes(keyword);  // ✅ MATCHING CORRECT FIELD
    });

    if (matchingEvents.length === 0) {
      alert(`No events found matching "${keyword}".`);
      return;
    }

    const deleteOps = matchingEvents.map(docSnap => deleteDoc(doc(db, "events", docSnap.id)));

    await Promise.all(deleteOps);

    alert(`Deleted ${matchingEvents.length} event(s) matching keyword "${keyword}" 🗑️`);
  } catch (error) {
    console.error("Error deleting events:", error);
    alert("Failed to delete events. Please try again later.");
  }
});


// Logout Button Redirect
/**document.getElementById("logoutBtn").addEventListener("click", () => {
  window.location.href = "index.html";
});**/
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";

const auth = getAuth();

document.getElementById("logoutBtn").addEventListener("click", () => {
  signOut(auth)
    .then(() => {
      // Successfully signed out
      window.location.href = "index.html";
    })
    .catch((error) => {
      console.error("Logout error:", error.message);
      alert("Failed to log out. Please try again.");
    });
});
