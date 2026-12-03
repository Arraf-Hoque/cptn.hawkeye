const calendarDates = document.querySelector(".calendar-dates");
const currentDateHeading = document.querySelector(".calendar-current-date");
const previousMonthButton = document.querySelector("#calendar-prev");
const nextMonthButton = document.querySelector("#calendar-next");
const eventForm = document.querySelector("#event-form");
const eventNameInput = document.querySelector("#event-name");
const eventList = document.querySelector("#event-list");
const selectedDateLabel = document.querySelector("#selected-date-label");
const eventMessage = document.querySelector("#event-message");
const storageKey = "thespianStageEvents";
const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const today = new Date();
let selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
let displayedMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let events = loadEvents();

function loadEvents() {
    const savedEvents = localStorage.getItem(storageKey);
    if (savedEvents === null) {
        return [];
    }

    const parsedEvents = JSON.parse(savedEvents);
    if (!Array.isArray(parsedEvents) || parsedEvents.some(event =>
        !event ||
        typeof event.id !== "string" ||
        typeof event.title !== "string" ||
        typeof event.date !== "string"
    )) {
        throw new Error("Saved calendar events have an invalid format.");
    }

    return parsedEvents;
}

function saveEvents(nextEvents) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(nextEvents));
        return true;
    } catch (error) {
        console.error("Could not save calendar events.", error);
        eventMessage.textContent = "Could not save changes. Check your browser storage settings.";
        return false;
    }
}

function getDateKey(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

function formatDate(date, options) {
    return new Intl.DateTimeFormat(undefined, options).format(date);
}

function renderCalendar() {
    currentDateHeading.textContent = `${months[displayedMonth.getMonth()]} ${displayedMonth.getFullYear()}`;

    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const previousMonthDays = new Date(year, month, 0).getDate();
    const cellCount = firstWeekday + daysInMonth > 35 ? 42 : 35;
    const fragment = document.createDocumentFragment();

    for (let cell = 0; cell < cellCount; cell++) {
        const dayNumber = cell - firstWeekday + 1;
        const listItem = document.createElement("li");

        if (dayNumber < 1 || dayNumber > daysInMonth) {
            const inactiveDay = dayNumber < 1
                ? previousMonthDays + dayNumber
                : dayNumber - daysInMonth;
            const inactiveDate = document.createElement("span");
            inactiveDate.textContent = inactiveDay;
            inactiveDate.setAttribute("aria-hidden", "true");
            listItem.append(inactiveDate);
        } else {
            const dayDate = new Date(year, month, dayNumber);
            const dateKey = getDateKey(dayDate);
            const dayEvents = events.filter(event => event.date === dateKey);
            const button = document.createElement("button");

            button.type = "button";
            button.textContent = dayNumber;
            button.dataset.date = dateKey;
            button.setAttribute("aria-label", `${formatDate(dayDate, {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            })}${dayEvents.length ? `, ${dayEvents.length} event${dayEvents.length === 1 ? "" : "s"}` : ""}`);
            button.setAttribute("aria-pressed", String(dateKey === getDateKey(selectedDate)));

            if (dateKey === getDateKey(today)) {
                button.classList.add("is-today");
            }
            if (dateKey === getDateKey(selectedDate)) {
                button.classList.add("is-selected");
            }
            if (dayEvents.length) {
                button.classList.add("has-events");
            }

            listItem.append(button);
        }

        fragment.append(listItem);
    }

    calendarDates.replaceChildren(fragment);
    renderSelectedDateEvents();
}

function renderSelectedDateEvents() {
    const dateKey = getDateKey(selectedDate);
    const selectedEvents = events.filter(event => event.date === dateKey);
    const fragment = document.createDocumentFragment();

    selectedDateLabel.textContent = formatDate(selectedDate, {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    if (selectedEvents.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "empty-events";
        emptyItem.textContent = "No events scheduled.";
        fragment.append(emptyItem);
    } else {
        selectedEvents.forEach(event => {
            const listItem = document.createElement("li");
            const title = document.createElement("span");
            const removeButton = document.createElement("button");

            title.textContent = event.title;
            removeButton.type = "button";
            removeButton.className = "event-remove";
            removeButton.textContent = "Remove";
            removeButton.dataset.eventId = event.id;
            removeButton.setAttribute("aria-label", `Remove ${event.title}`);

            listItem.append(title, removeButton);
            fragment.append(listItem);
        });
    }

    eventList.replaceChildren(fragment);
}

calendarDates.addEventListener("click", event => {
    const dayButton = event.target.closest("button[data-date]");
    if (!dayButton) {
        return;
    }

    const [year, month, day] = dayButton.dataset.date.split("-").map(Number);
    selectedDate = new Date(year, month - 1, day);
    eventMessage.textContent = "";
    renderCalendar();
});

function changeMonth(offset) {
    displayedMonth = new Date(
        displayedMonth.getFullYear(),
        displayedMonth.getMonth() + offset,
        1
    );
    const lastDay = new Date(
        displayedMonth.getFullYear(),
        displayedMonth.getMonth() + 1,
        0
    ).getDate();
    selectedDate = new Date(
        displayedMonth.getFullYear(),
        displayedMonth.getMonth(),
        Math.min(selectedDate.getDate(), lastDay)
    );
    eventMessage.textContent = "";
    renderCalendar();
}

previousMonthButton.addEventListener("click", () => changeMonth(-1));
nextMonthButton.addEventListener("click", () => changeMonth(1));

eventForm.addEventListener("submit", event => {
    event.preventDefault();
    const title = eventNameInput.value.trim();

    if (!title) {
        eventMessage.textContent = "Enter an event name before adding it.";
        eventNameInput.focus();
        return;
    }

    const nextEvents = events.concat({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title,
        date: getDateKey(selectedDate)
    });

    if (saveEvents(nextEvents)) {
        events = nextEvents;
        eventForm.reset();
        eventMessage.textContent = "Event added.";
        renderCalendar();
    }
});

eventList.addEventListener("click", event => {
    const removeButton = event.target.closest("button[data-event-id]");
    if (!removeButton) {
        return;
    }

    const nextEvents = events.filter(savedEvent => savedEvent.id !== removeButton.dataset.eventId);
    if (saveEvents(nextEvents)) {
        events = nextEvents;
        eventMessage.textContent = "Event removed.";
        renderCalendar();
    }
});

renderCalendar();
