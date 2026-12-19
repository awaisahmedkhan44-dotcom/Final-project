
/* =========================================
   NEIGHBOURLY EVENTS APPLICATION
   ========================================= */

var events = [];
var rsvps = [];
var currentCategory = "all";
var currentSearch = "";
var weatherData = null;

/* =========================================
   1. ENGLISH AND FRENCH TRANSLATIONS
   ========================================= */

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
    eventFull: "Sorry, this event is full.",
    saveError: "Unable to save your RSVP. Please try again."
  },

  fr: {
    darkMode: "Mode sombre",
    lightMode: "Mode clair",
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
    saveError: "Impossible d'enregistrer votre inscription. Veuillez réessayer."
  }
};

/* =========================================
   2. LANGUAGE FUNCTIONS
   ========================================= */

function getLanguage() {
  try {
    var savedLanguage = localStorage.getItem("language");
    return translations[savedLanguage] ? savedLanguage : "en";
  } catch (error) {
    return "en";
  }
}

function translate(key) {
  return translations[getLanguage()][key] || key;
}

function changeLanguage(language) {
  if (!translations[language]) {
    language = "en";
  }

  try {
    localStorage.setItem("language", language);
  } catch (error) {
    console.error("Unable to save language:", error);
  }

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
  renderWeather();
  updateThemeButton();
}

/* Language selector */

var languageSelector = document.getElementById("language-selector");

if (languageSelector) {
  languageSelector.value = getLanguage();

  languageSelector.addEventListener("change", function() {
    changeLanguage(this.value);
  });
}

/* =========================================
   3. LOCAL STORAGE FUNCTIONS
   ========================================= */

function getSavedRsvps() {
  try {
    var saved = JSON.parse(localStorage.getItem("rsvps") || "[]");

    if (!Array.isArray(saved)) {
      throw new Error("Invalid RSVP storage");
    }

    return saved.filter(function(rsvp) {
      return rsvp &&
        typeof rsvp === "object" &&
        typeof rsvp.name === "string";
    });

  } catch (error) {
    console.error("Invalid RSVP data:", error);

    try {
      localStorage.removeItem("rsvps");
    } catch (storageError) {
      console.error("Unable to clear invalid RSVP data:", storageError);
    }

    return [];
  }
}

function saveRsvps() {
  try {
    localStorage.setItem("rsvps", JSON.stringify(rsvps));
    return true;
  } catch (error) {
    console.error("Unable to save RSVPs:", error);
    return false;
  }
}

/* =========================================
   4. WEATHER API
   ========================================= */

function renderWeather() {
  var weatherElement = document.getElementById("weather");

  if (!weatherElement) return;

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
      if (
        !data.current ||
        typeof data.current.temperature_2m !== "number"
      ) {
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
      renderWeather();
    });
}

/* =========================================
   5. LOAD EVENTS
   ========================================= */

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

      events = data.filter(function(event) {
        return event &&
          event.id !== undefined &&
          typeof event.title === "string" &&
          typeof event.description === "string" &&
          typeof event.location === "string" &&
          typeof event.category === "string" &&
          Number.isFinite(Number(event.spotsLeft)) &&
          Number(event.spotsLeft) >= 0;
      });

      sortEvents();
      renderEvents();
      fillEventSelect();
    })
    .catch(function(error) {
      console.error("Events error:", error);

      var container = document.getElementById("events");

      if (container) {
        container.textContent = translate("eventError");
      }
    });
}

/* =========================================
   6. SORT EVENTS BY DATE
   ========================================= */

function sortEvents() {
  events.sort(function(a, b) {
    return new Date(a.date) - new Date(b.date);
  });
}

/* =========================================
   7. EVENT LANGUAGE SUPPORT
   ========================================= */

// Optional French fields can be added to events.json:
// title_fr, description_fr, location_fr

function getEventText(event, field) {
  var language = getLanguage();

  if (language === "fr" && event[field + "_fr"]) {
    return event[field + "_fr"];
  }

  return event[field] || "";
}

function getCategoryLabel(category) {
  var key = String(category || "").toLowerCase();
  return translate(key);
}

/* =========================================
   8. RSVP CAPACITY
   ========================================= */

// Available spots are calculated from the original
// event capacity minus saved registrations.

function getAvailableSpots(event) {
  var registeredCount = getSavedRsvps().filter(function(rsvp) {
    return String(rsvp.eventId) === String(event.id);
  }).length;

  return Math.max(0, Number(event.spotsLeft) - registeredCount);
}

/* =========================================
   9. SEARCH AND CATEGORY FILTERING
   ========================================= */

function filterEvents() {
  var term = currentSearch.trim().toLowerCase();

  return events.filter(function(event) {
    var matchesCategory =
      currentCategory === "all" ||
      event.category.toLowerCase() === currentCategory.toLowerCase();

    var searchableText = (
      event.title + " " +
      getEventText(event, "title") + " " +
      event.description + " " +
      getEventText(event, "description") + " " +
      event.location + " " +
      getEventText(event, "location")
    ).toLowerCase();

    var matchesSearch = searchableText.includes(term);

    return matchesCategory && matchesSearch;
  });
}

/* =========================================
   10. RENDER EVENT CARDS
   ========================================= */

function renderEvents() {
  var container = document.getElementById("events");

  if (!container) return;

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
    heading.textContent = getEventText(event, "title");

    var meta = document.createElement("div");
    meta.className = "event-meta";

    meta.textContent =
      event.date + " · " +
      getEventText(event, "location") + " · " +
      getCategoryLabel(event.category);

    var description = document.createElement("p");
    description.className = "event-desc";
    description.textContent = getEventText(event, "description");

    var spots = document.createElement("div");
    spots.className = "spots";

    var availableSpots = getAvailableSpots(event);

    spots.textContent = availableSpots <= 0
      ? translate("full")
      : availableSpots + " " + translate("spotsLeft");

    var button = document.createElement("button");
    button.type = "button";
    button.className = "rsvp-btn";
    button.textContent = translate("rsvp");
    button.dataset.eventId = event.id;

    if (availableSpots <= 0) {
      button.disabled = true;
      button.textContent = translate("full");
    }

    card.appendChild(heading);
    card.appendChild(meta);
    card.appendChild(description);
    card.appendChild(spots);
    card.appendChild(button);

    container.appendChild(card);
  });
}

/* =========================================
   11. EVENT RSVP BUTTONS
   ========================================= */

var eventContainer = document.getElementById("events");

if (eventContainer) {
  eventContainer.addEventListener("click", function(e) {
    var button = e.target.closest(".rsvp-btn");

    if (!button || button.disabled) {
      return;
    }

    goToRsvp(button.dataset.eventId);
  });
}

function goToRsvp(id) {
  var select = document.getElementById("event-select");

  if (select) {
    select.value = String(id);
  }

  location.hash = "rsvp";
}

/* =========================================
   12. FILL EVENT DROPDOWN
   ========================================= */

function fillEventSelect() {
  var select = document.getElementById("event-select");

  if (!select) return;

  var previousValue = select.value;

  select.replaceChildren();

  var defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = translate("selectEvent");

  select.appendChild(defaultOption);

  events.forEach(function(event) {
    var option = document.createElement("option");
    option.value = event.id;
    option.textContent = getEventText(event, "title");

    if (getAvailableSpots(event) <= 0) {
      option.disabled = true;
      option.textContent += " (" + translate("full") + ")";
    }

    select.appendChild(option);
  });

  if (events.some(function(event) {
    return String(event.id) === String(previousValue) &&
      getAvailableSpots(event) > 0;
  })) {
    select.value = previousValue;
  }
}

/* =========================================
   13. SEARCH EVENTS
   ========================================= */

var searchInput = document.getElementById("search");

if (searchInput) {
  searchInput.addEventListener("input", function() {
    currentSearch = this.value;
    renderEvents();
  });
}

/* =========================================
   14. CATEGORY FILTERS
   ========================================= */

var buttons = document.querySelectorAll(".filter-btn");

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    currentCategory = this.dataset.category || "all";
    renderEvents();
  });
});

/* =========================================
   15. RENDER RECENT RSVPS
   ========================================= */

function renderRecent() {
  var list = document.getElementById("recent-list");

  if (!list) return;

  list.replaceChildren();

  rsvps = getSavedRsvps();

  rsvps.forEach(function(rsvp) {
    var item = document.createElement("li");

    var event = events.find(function(savedEvent) {
      return String(savedEvent.id) === String(rsvp.eventId);
    });

    var eventName = event
      ? getEventText(event, "title")
      : rsvp.event || "";

    item.textContent =
      rsvp.name + " " +
      translate("goingTo") + " " +
      eventName;

    list.appendChild(item);
  });
}

/* =========================================
   16. RSVP FORM SUBMISSION
   ========================================= */

var rsvpForm = document.getElementById("rsvp-form");

if (rsvpForm) {
  rsvpForm.addEventListener("submit", function(e) {
    e.preventDefault();

    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var eventSelect = document.getElementById("event-select");
    var success = document.getElementById("success");

    if (!nameInput || !emailInput || !eventSelect || !success) {
      return;
    }

    var name = nameInput.value.trim();
    var email = emailInput.value.trim().toLowerCase();
    var eventId = eventSelect.value;

    success.textContent = "";

    if (!name) {
      alert(translate("pleaseEnterName"));
      nameInput.focus();
      return;
    }

    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    var selectedEvent = events.find(function(event) {
      return String(event.id) === String(eventId);
    });

    if (!selectedEvent) {
      alert(translate("invalidEvent"));
      return;
    }

    if (getAvailableSpots(selectedEvent) <= 0) {
      alert(translate("eventFull"));
      renderEvents();
      fillEventSelect();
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

    if (!saveRsvps()) {
      success.textContent = translate("saveError");
      return;
    }

    success.textContent =
      translate("thanks") + " " +
      name + ", " +
      translate("seeYouThere");

    this.reset();

    renderEvents();
    fillEventSelect();
    renderRecent();
  });
}

/* =========================================
   17. DARK MODE / LIGHT MODE
   ========================================= */

var themeToggle = document.getElementById("theme-toggle");

function updateThemeButton() {
  if (!themeToggle) return;

  var language = getLanguage();

  var currentTheme =
    document.documentElement.dataset.theme || "light";

  var labelKey =
    currentTheme === "dark" ? "lightMode" : "darkMode";

  themeToggle.textContent =
    translations[language][labelKey];

  themeToggle.setAttribute(
    "aria-pressed",
    String(currentTheme === "dark")
  );
}

function setTheme(theme) {
  var validTheme = theme === "dark" ? "dark" : "light";

  document.documentElement.dataset.theme = validTheme;

  try {
    localStorage.setItem("neighbourly-theme", validTheme);
  } catch (error) {
    console.error("Unable to save theme:", error);
  }

  updateThemeButton();
}

function initializeTheme() {
  var savedTheme = "light";

  try {
    savedTheme = localStorage.getItem("neighbourly-theme") || "light";
  } catch (error) {
    console.error("Unable to read saved theme:", error);
  }

  setTheme(savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", function() {
    var currentTheme =
      document.documentElement.dataset.theme || "light";

    var newTheme =
      currentTheme === "dark" ? "light" : "dark";

    setTheme(newTheme);
  });
}

/* =========================================
   18. INITIALIZE APPLICATION
   ========================================= */

function init() {
  initializeTheme();
  changeLanguage(getLanguage());
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
