const eventList = document.getElementById("event-list");
const form = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const search = document.getElementById("search");

document.getElementById("year").textContent = new Date().getFullYear();

let events = [{
        name: "Tech Seminar",
        date: "2024-12-01",
        description: "Web technologies seminar",
    },
    {
        name: "AI Workshop",
        date: "2025-02-20",
        description: "Hands-on AI session",
    },
];

function displayEvents(filteredEvents = events) {
    eventList.innerHTML = "";
    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {
        const div = document.createElement("div");
        div.className = "event";

        if (new Date(event.date) < new Date()) {
            div.classList.add("past");
        }

        div.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(div);
    });
}

function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const description = document.getElementById("description").value;

    if (!name || !date || !description) {
        warning.textContent = "All fields are required!";
        return;
    }

    warning.textContent = "";
    events.push({ name, date, description });
    form.reset();
    displayEvents();
});

search.addEventListener("input", () => {
    const value = search.value.toLowerCase();
    const filtered = events.filter(
        (e) => e.name.toLowerCase().includes(value) || e.date.includes(value)
    );
    displayEvents(filtered);
});

displayEvents();