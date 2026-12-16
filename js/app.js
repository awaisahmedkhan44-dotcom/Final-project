// Neighbourly events app
// v0.3 - last updated by contractor

// TODO: move this somewhere safe before launch
var NEWSLETTER_API_KEY = 'DEMO-KEY-not-real-123';
console.log('newsletter key loaded', NEWSLETTER_API_KEY);

var events = [];
var rsvps = [];

// English and French translations

var translations = {
  en: {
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
    spotsLeft: "spots left",
    full: "Full",
    pleaseEnterName: "Please enter your name",
    thanks: "Thanks",
    seeYouThere: "see you there!",
    goingTo: "is going to"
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
    spotsLeft: "places restantes",
    full: "Complet",
    pleaseEnterName: "Veuillez entrer votre nom",
    thanks: "Merci",
    seeYouThere: "à bientôt !",
    goingTo: "participe à"
  }
};


// Change language function

function changeLanguage(language) {

  localStorage.setItem("language", language);

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(function(element) {
    var key = element.getAttribute("data-i18n");

    element.textContent = translations[language][key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function(element) {
    var key = element.getAttribute("data-i18n-placeholder");

    element.placeholder = translations[language][key];
  });

  // Translate dynamically generated interface
  renderEvents(events);
  fillEventSelect();
  renderRecent();
}


// Language selector event

document.getElementById("language-selector").addEventListener("change", function() {
  changeLanguage(this.value);
});


// Remember selected language after refresh

var savedLanguage = localStorage.getItem("language") || "en";

document.getElementById("language-selector").value = savedLanguage;

changeLanguage(savedLanguage);
function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      events = data;
      sortEvents();
      renderEvents(events);
      fillEventSelect();
      console.log('events', events);
    });
}

function sortEvents() {
  events.sort(function (a, b) {
    if (a.date > b.date) return 1;
    return -1;
  });
}

function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
    var language = localStorage.getItem("language") || "en";

    if (ev.spotsLeft === 0) {
      status = translations[language].full;
    } else {
      status = ev.spotsLeft + ' ' + translations[language].spotsLeft;
    }
    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <div class="rsvp-btn" onclick="goToRsvp(${ev.id})"> ${translations[language].rsvp}</div>
      </div>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById('event-select');
    var language = localStorage.getItem("language") || "en";
  select.innerHTML = '<option value="">' +
    translations[language].selectEvent +
    '</option>';
  for (var i = 0; i < events.length; i++) {
    select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search
document.getElementById('search').addEventListener('input', function () {
  var term = document.getElementById('search').value;
  var results = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].title.includes(term)) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});

// category filter
var buttons = document.querySelectorAll('.filter-btn');
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    var category = e.target.dataset.category;
    if (category == 'all') {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) {
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
function loadWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
            return response.json();
    })
    .then(function (data) {
      var language = localStorage.getItem("language") || "en";
      document.getElementById('weather').innerHTML =
      translations[language].weather +
       data.current.temperature_2m + '&deg;C';
    });
  }

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
    e.preventDefault();

  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var eventId = document.getElementById('event-select').value;
  var language = localStorage.getItem("language") || "en";

  if (name.trim() == '') {
        alert(translations[language].pleaseEnterName);
        return;
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }
 if (!ev) {
    return;
  }
    rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];

  rsvps.push({ name: name, email: email, event: ev.title });
  localStorage.setItem('rsvps',JSON.stringify(rsvps));

  document.getElementById('success').textContent = 'Thanks ' + name + ', see you there!';
  renderRecent();
});

function renderRecent() {


  // Get saved RSVP data from Local Storage
  var savedRsvps = localStorage.getItem('rsvps');

    // Convert JSON string into JavaScript array
  try {
    rsvps = savedRsvps ? JSON.parse(savedRsvps) : [];
  } catch (error) {
    console.error("Invalid RSVP data:", error);
    rsvps = [];
    localStorage.removeItem('rsvps');
  }  var list = document.getElementById('recent-list');
  list.innerHTML = '';
    var language = localStorage.getItem("language") || "en";

  for (var i = 0; i < rsvps.length; i++) {
    list.innerHTML += '<li>' +
    rsvps[i].name + ' ' +
    translations[language].goingTo + ' ' +
      rsvps[i].event +
       '</li>';
  }
}

function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
