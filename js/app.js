
// Neighbourly Events Application

var events = [];
var rsvps = [];
var currentCategory = "all";
var currentSearch = "";

// English and French translations

var translations = {
  en: {
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    events: "Events",
    rsvp: "RSVP",
    about: "About",
    upcomingEvents: "Upcoming Events",
    searchLabel: "Search events:",
    searchPlaceholder: "Search events...",
    all: "All",
    workshops: "Workshops",
    social: "Social",
    sports: "Sports",
    rsvpHeading: "RSVP for an event",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "Email",
    event: "Event",
    selectEvent: "Select an event",
    message: "Message",
    messagePlaceholder: "Anything we should know?",
    sendRSVP: "Send RSVP",
    recentRSVPs: "Recent RSVPs",
    aboutHeading: "About Neighbourly",
    aboutText: "Neighbourly is the events board for our community centre. Workshops, socials and sports for every age. All events are free unless noted.",
    footer: "© Neighbourly Community Centre",
    weather: "Today at the centre: ",
    weatherError: "Weather information is currently unavailable.",
    spotsLeft: "spots left",
    full: "Full",
    noEvents: "No events found.",
    pleaseEnterName: "Please enter your name.",
    duplicateRSVP: "You have already registered for this event.",
    thanks: "Thanks",
    seeYouThere: "see you there!",
    goingTo: "is going to",
    eventError: "Unable to load events. Please try again later.",
    invalidEvent: "Please select a valid event.",
    eventFull: "Sorry, this event is full."
  },

  fr: {
    events: "Événements",
    rsvp: "Inscription",
    about: "À propos",
    upcomingEvents: "Événements à venir",
    searchLabel: "Rechercher des événements :",
    searchPlaceholder: "Rechercher des événements...",
    all: "Tous",
    workshops: "Ateliers",
    social: "Activités sociales",
    sports: "Sports",
    rsvpHeading: "S'inscrire à un événement",
    name: "Nom",
    namePlaceholder: "Votre nom",
    email: "Courriel",
    emailPlaceholder: "Courriel",
    event: "Événement",
    selectEvent: "Sélectionnez un événement",
    message: "Message",
    messagePlaceholder: "Y a-t-il quelque chose que nous devrions savoir ?",
    sendRSVP: "Envoyer l'inscription",
    recentRSVPs: "Inscriptions récentes",
    aboutHeading: "À propos de Neighbourly",
    aboutText: "Neighbourly est le tableau des événements de notre centre communautaire. Des ateliers, des activités sociales et des sports pour tous les âges. Tous les événements sont gratuits, sauf indication contraire.",
    footer: "© Centre communautaire Neighbourly",
    weather: "Aujourd'hui au centre : ",
    weatherError: "Les informations météorologiques sont actuellement indisponibles.",
    spotsLeft: "places restantes",
    full: "Complet",
    noEvents: "Aucun événement trouvé.",
    pleaseEnterName: "Veuillez entrer votre nom.",
    duplicateRSVP: "Vous êtes déjà inscrit à cet événement.",
    thanks: "Merci",
    seeYouThere: "à bientôt !",
    goingTo: "participe à",
    eventError: "Impossible de charger les événements. Veuillez réessayer plus tard.",
    invalidEvent: "Veuillez sélectionner un événement valide.",
    eventFull: "Désolé, cet événement est complet.",
    darkMode: "Mode sombre",
    lightMode: "Mode clair"
  }
};

function getLanguage() {
  return localStorage.getItem("language") || "en";
}

function translate(key) {
  return translations[getLanguage()][key] || key;
}

// Change language

function changeLanguage(language) {
  if (!translations[language]) {
    language = "en";
  }

  localStorage.setItem("language", language);
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(function(element) {
    var key = element.getAttribute("data-i18n");

    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function(element) {
    var key = element.getAttribute("data-i18n-placeholder");

    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  renderEvents();
  fillEventSelect();
  renderRecent();

  // Update weather text without making another request
  if (weatherData !== null) {
    renderWeather();
  }
}

var languageSelector = document.getElementById("language-selector");

languageSelector.addEventListener("change", function() {
  changeLanguage(this.value);
});

var savedLanguage = getLanguage();

languageSelector.value = translations[savedLanguage] ? savedLanguage : "en";

// Weather data

var weatherData = null;

function renderWeather() {
  var weatherElement = document.getElementById("weather");

  if (!weatherData) {
    weatherElement.textContent = translate("weatherError");
    return;
  }

  weatherElement.textContent =
    translate("weather") + weatherData.temperature + "°C";
}

function loadWeather() {
  fetch("https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m")
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Weather request failed");
      }

      return response.json();
    })
    .then(function(data) {
      if (!data.current || typeof data.current.temperature_2m !== "number") {
        throw new Error("Invalid weather data");
      }

      weatherData = {
        temperature: data.current.temperature_2m
      };

      renderWeather();
    })
    .catch(function(error) {
      console.error("Weather error:", error);
      weatherData = null;
      document.getElementById("weather").textContent =
        translate("weatherError");
    });
}

// Load events

function loadEvents() {
  fetch("data/events.json")
    .then(function(response) {
      if (!response.ok) {
        throw new Error("Events request failed");
      }

      return response.json();
    })
    .then(function(data) {
      if (!Array.isArray(data)) {
        throw new Error("Invalid events data");
      }

      events = data;

      sortEvents();
      renderEvents();
      fillEventSelect();
    })
    .catch(function(error) {
      console.error("Events error:", error);

      document.getElementById("events").textContent =
        translate("eventError");
    });
}

// Sort events by date

function sortEvents() {
  events.sort(function(a, b) {
    return new Date(a.date) - new Date(b.date);
  });
}

// Search and category filtering

function filterEvents() {
  var term = currentSearch.trim().toLowerCase();

  return events.filter(function(event) {
    var matchesCategory =
      currentCategory === "all" ||
      event.category.toLowerCase() === currentCategory.toLowerCase();

    var searchableText = (
      event.title + " " +
      event.description + " " +
      event.location
    ).toLowerCase();

    var matchesSearch = searchableText.includes(term);

    return matchesCategory && matchesSearch;
  });
}

// Render events safely

function renderEvents() {
  var container = document.getElementById("events");
  var filteredEvents = filterEvents();

  container.replaceChildren();

  if (filteredEvents.length === 0) {
    container.textContent = translate("noEvents");
    return;
  }

  filteredEvents.forEach(function(event) {
    var card = document.createElement("div");
    card.className = "card";

    var heading = document.createElement("h3");
    heading.textContent = event.title;

    var meta = document.createElement("div");
    meta.className = "event-meta";
    meta.textContent =
      event.date + " · " + event.location + " · " + event.category;

    var description = document.createElement("p");
    description.className = "event-desc";
    description.textContent = event.description;

    var spots = document.createElement("div");
    spots.className = "spots";

    spots.textContent = event.spotsLeft <= 0
      ? translate("full")
      : event.spotsLeft + " " + translate("spotsLeft");

    var button = document.createElement("button");
    button.type = "button";
    button.className = "rsvp-btn";
    button.textContent = translate("rsvp");
    button.dataset.eventId = event.id;

    card.appendChild(heading);
    card.appendChild(meta);
    card.appendChild(description);
    card.appendChild(spots);
    card.appendChild(button);

    container.appendChild(card);
  });
}

// Event RSVP buttons

document.getElementById("events").addEventListener("click", function(e) {
  var button = e.target.closest(".rsvp-btn");

  if (!button) {
    return;
  }

  goToRsvp(button.dataset.eventId);
});

function goToRsvp(id) {
  document.getElementById("event-select").value = id;
  location.hash = "rsvp";
}

// Fill event dropdown

function fillEventSelect() {
  var select = document.getElementById("event-select");

  select.replaceChildren();

  var defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = translate("selectEvent");

  select.appendChild(defaultOption);

  events.forEach(function(event) {
    var option = document.createElement("option");
    option.value = event.id;
    option.textContent = event.title;

    select.appendChild(option);
  });
}

// Search events

document.getElementById("search").addEventListener("input", function() {
  currentSearch = this.value;
  renderEvents();
});

// Category filters

var buttons = document.querySelectorAll(".filter-btn");

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    currentCategory = this.dataset.category;
    renderEvents();
  });
});

// Load recent RSVPs

function getSavedRsvps() {
  try {
    var saved = JSON.parse(localStorage.getItem("rsvps") || "[]");

    if (!Array.isArray(saved)) {
      throw new Error("Invalid RSVP storage");
    }

    return saved;
  } catch (error) {
    console.error("Invalid RSVP data:", error);
    localStorage.removeItem("rsvps");
    return [];
  }
}

function renderRecent() {
  var list = document.getElementById("recent-list");

  list.replaceChildren();

  rsvps = getSavedRsvps();

  rsvps.forEach(function(rsvp) {
    var item = document.createElement("li");

    item.textContent =
      rsvp.name + " " + translate("goingTo") + " " + rsvp.event;

    list.appendChild(item);
  });
}

// RSVP form

document.getElementById("rsvp-form").addEventListener("submit", function(e) {
  e.preventDefault();

  var nameInput = document.getElementById("name");
  var emailInput = document.getElementById("email");
  var eventSelect = document.getElementById("event-select");
  var success = document.getElementById("success");

  var name = nameInput.value.trim();
  var email = emailInput.value.trim().toLowerCase();
  var eventId = eventSelect.value;

  success.textContent = "";

  if (!name) {
    alert(translate("pleaseEnterName"));
    return;
  }

  var selectedEvent = events.find(function(event) {
    return String(event.id) === String(eventId);
  });

  if (!selectedEvent) {
    alert(translate("invalidEvent"));
    return;
  }

  if (selectedEvent.spotsLeft <= 0) {
    alert(translate("eventFull"));
    return;
  }

  rsvps = getSavedRsvps();

  var alreadyRegistered = rsvps.some(function(rsvp) {
    return rsvp.email &&
      rsvp.email.toLowerCase() === email &&
      String(rsvp.eventId) === String(selectedEvent.id);
  });

  if (alreadyRegistered) {
    alert(translate("duplicateRSVP"));
    return;
  }

  var newRsvp = {
    name: name,
    email: email,
    event: selectedEvent.title,
    eventId: selectedEvent.id
  };

  rsvps.push(newRsvp);

  try {
    localStorage.setItem("rsvps", JSON.stringify(rsvps));
  } catch (error) {
    console.error("Unable to save RSVP:", error);
    success.textContent = translate("eventError");
    return;
  }

  success.textContent =
    translate("thanks") + " " + name + ", " +
    translate("seeYouThere");

  this.reset();

  renderRecent();
});

// DARK MODE / LIGHT MODE

const themeToggle = document.getElementById("theme-toggle");

function updateThemeButton() {
  if (!themeToggle) return;

  const language = getLanguage();
  const currentTheme =
    document.documentElement.dataset.theme || "light";

  const labelKey =
    currentTheme === "dark" ? "lightMode" : "darkMode";

  themeToggle.textContent =
    translations[language][labelKey];

  themeToggle.setAttribute(
    "aria-pressed",
    String(currentTheme === "dark")
  );
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;

  localStorage.setItem("neighbourly-theme", theme);

  updateThemeButton();
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("neighbourly-theme");

  setTheme(savedTheme === "dark" ? "dark" : "light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const currentTheme =
      document.documentElement.dataset.theme || "light";

    const newTheme =
      currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);
  });
}

initializeTheme();

// Initialize application

function init() {
  changeLanguage(getLanguage());
  updateThemeButton();
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
