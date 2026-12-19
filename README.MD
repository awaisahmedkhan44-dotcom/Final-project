# Neighbourly Events

## Project Overview

Neighbourly Events is a community event website designed to help people discover and participate in activities organized by their local community centre.

The website allows users to browse upcoming events, search for activities, filter events by category, check current weather information, and register their interest through an RSVP form.

The application also supports English and French languages to make the website more accessible to a wider community.

## Features

- **Event Listings:** Display upcoming community events with dates, locations, descriptions, and available spots.
- **Search Events:** Search for events by title.
- **Category Filters:** Filter events by Workshops, Social, and Sports.
- **Weather Information:** Display current weather temperature for Toronto using the Open-Meteo API.
- **RSVP Registration:** Submit your name, email, and selected event through an RSVP form.
- **Recent RSVPs:** Display recent event registrations.
- **Bilingual Support:** Switch between English and French using the language selector.
- **Language Persistence:** Remember the selected language using Local Storage.
- **Responsive Interface:** Simple interface designed for easy navigation.

## Lighthouse Performance Scores

The website was tested using Google Lighthouse before and after improvements.

### Previous Lighthouse Scores

- **Performance:** 99
- **Accessibility:** 56
- **Best Practices:** 73
- **SEO:** 82

### Final Lighthouse Scores

- **Performance:** 100
- **Accessibility:** 92
- **Best Practices:** 96
- **SEO:** 91

### Improvements

The Lighthouse results show significant improvements in accessibility, best practices, and SEO. Performance remained high, with a small decrease from 99 to 98.

| Category       | Previous | Final |
| -------------- | -------: | ----: |
| Performance    |       99 |    100 |
| Accessibility  |       56 |    92 |
| Best Practices |       73 |    96 |
| SEO            |       82 |    91 |

## Technologies Used

- HTML5 – Website structure and semantic elements.
- CSS3 – Styling and layout.
- JavaScript – Application functionality and dynamic content.
- JSON – Store and retrieve event information.
- Fetch API – Load event data and weather information.
- Local Storage – Save language preferences and RSVP information.
- Open-Meteo API – Retrieve current weather information.
- Git & GitHub – Version control and project management.
- Vercel – Website deployment.

## Project Structure

```text
Final-project/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── data/
│   └── events.json
│
├── img/
│   └── logo.svg
│
└── README.md
```

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all project files and folders are in the correct locations.
4. Open `index.html` using the Live Server extension.
5. The website will open in your browser.

**Note:** Use a local development server such as VS Code Live Server because the application loads event information using the Fetch API.

## Language Support

The website supports two languages:

- English (EN)
- French (FR)

Users can change the language using the language selector in the navigation bar. The selected language is saved in Local Storage and restored when the page is refreshed.

## Weather Information

The application uses the Open-Meteo API to retrieve current temperature information for Toronto, Ontario.

API: [https://open-meteo.com/](https://open-meteo.com/)

## Future Improvements

- Add more community events and categories.
- Improve mobile responsiveness.
- Add event registration validation.
- Store RSVP submissions in a database.
- Add more language options.
- Improve accessibility and user experience.

## Author

**Awais Ahmed Khan**

Software Development Bridging Program – Front-End Stream

## License

This project was developed for educational purposes as part of a front-end web development project.
