# ISSUES
   # Fix RSVP submission and data persistence
  - WHAT:
Improve RSVP form validation, submission handling and data persistence.

- WHERE:
js/app.js – RSVP form event listener and renderRecent().

- EVIDENCE:

Prevent default form submission.
Validate user input.
Save RSVP records using JSON.stringify().
Retrieve saved records using JSON.parse().
Display recent RSVPs after refreshing the page.
- WHO IT AFFECTS:
Users registering for community events.

- ROOT CAUSE:
Incorrect Local Storage data handling and incomplete form validation.

- SEVERITY:
High.
   # Implement bilingual language switching
  - WHAT:
Implement complete English and French language support across the interface.

- WHERE:
index.html and js/app.js.

- EVIDENCE:

Add English and French translations.
Translate navigation, headings, labels and buttons.
Translate dynamically generated event content where applicable.
Save language preference using Local Storage.
Update the HTML lang attribute.
- WHO IT AFFECTS:
English- and French-speaking visitors.

- ROOT CAUSE:
Interface initially supported only static English text.

- SEVERITY:
High.
   # No semantic <header>
   - WHAT:
The website does not use a semantic HTML

element to identify the introductory content at the top of the webpage.
- WHERE:
The issue is located at the top of the index.html file, where the website logo, heading, and navigation are displayed.

- EVIDENCE:
The HTML uses non-semantic elements or lacks a

wrapper around the introductory content. This can be verified by inspecting the HTML source code.
- WHO IT AFFECTS:

Screen reader users may have difficulty identifying the page's introductory section.
Users relying on assistive technology may find page navigation less clear.
Developers may find the HTML structure harder to understand.

- ROOT CAUSE:
The developer did not use semantic HTML5 elements when creating the website structure and may have relied on generic elements instead.

- SEVERITY:
Medium
This is a moderate accessibility and code-structure issue. It does not prevent the website from working, but it reduces semantic clarity and can make navigation less convenient for assistive technology users.
   # No semantic <nav>
   - WHAT:
The website does not use the semantic HTML

element to identify the main navigation links.
- WHERE:
In index.html, the navigation section containing links such as Home, Events, and RSVP.

- EVIDENCE:
The navigation links are present, but they are not wrapped inside a semantic

element.
- WHO IT AFFECTS:

Screen reader users may have difficulty identifying the main navigation section.
Users relying on assistive technology may find it harder to navigate the website.
Developers may have difficulty understanding the page structure.
- ROOT CAUSE:
The developer used generic HTML elements or link elements without properly identifying the navigation section using semantic HTML5.

- SEVERITY:
Medium
The links may still work, but the missing

element reduces accessibility and makes the website structure less meaningful to assistive technologies.
   # Logo missing alt text
  - WHAT:
The website logo image does not have an alt attribute to describe the image to users who cannot see it.

- WHERE:
In index.html, inside the website header, where the Neighbourly logo is displayed.

- EVIDENCE:
The logo's  element does not contain descriptive alternative text.

Example of the problem:
()

- WHO IT AFFECTS:
Screen reader users cannot identify the logo through its alternative text.
Visually impaired users may miss important branding information.
Users with images disabled may not understand what the image represents.
- ROOT CAUSE:
The developer added the logo image but forgot to include the alt attribute when writing the HTML.

- SEVERITY:
Medium
This is an accessibility issue because screen readers cannot communicate the logo's meaning without alternative text.
   # Search input missing label
  - WHAT:
The search input field does not have an associated to explain its purpose to users.

- WHERE:
In index.html, in the events search section where users enter keywords to search for events.

- EVIDENCE:
The search input does not have an associated element or accessible name.

Example of the problem:
<input
type="text"
id="search-input"
placeholder="Search events..."

- WHO IT AFFECTS:
Screen reader users may not understand the purpose of the search field.
Visually impaired users may have difficulty identifying the input.
Users relying on assistive technology may experience navigation difficulties.
- ROOT CAUSE:
The developer added a search input with a placeholder but forgot to provide an accessible label.

- SEVERITY:
Medium
This is an accessibility issue because users relying on screen readers may not have a clear, properly associated name for the search 
   # Email input has incorrect type
  - WHAT:
The search input field does not have an associated to explain its purpose to users.

- WHERE:
In index.html, in the events search section where users enter keywords to search for events.

- EVIDENCE:
The search input does not have an associated element or accessible name.

Example of the problem:
<input
type="text"
id="search-input"
placeholder="Search events..."

- WHO IT AFFECTS:
Screen reader users may not understand the purpose of the search field.
Visually impaired users may have difficulty identifying the input.
Users relying on assistive technology may experience navigation difficulties.
- ROOT CAUSE:
The developer added a search input with a placeholder but forgot to provide an accessible label.

- SEVERITY:
Medium
This is an accessibility issue because users relying on screen readers may not have a clear, properly associated name for the search 
   # Form inputs missing labels 
 - WHAT:
The form input fields do not have properly associated elements to describe what information users should enter.

- WHERE :
In index.html, inside the RSVP or registration form where users enter their personal information.

- EVIDENCE:
The form contains input fields without associated labels.

Example of the problem:

- WHO IT AFFECTS:
Screen reader users may not understand what information each field requires.
Visually impaired users may have difficulty identifying form fields.
Users with cognitive disabilities may find the form harder to complete.
ROOT CAUSE:
The developer created form input fields but forgot to associate descriptive labels with each field.

- SEVERITY:
Medium
This is an accessibility issue that can make forms difficult to understand and complete, particularly for users relying on assistive technology.

   # Improve external weather API integration
  - WHAT:
Improve weather data retrieval and error handling.

- WHERE:
js/app.js – loadWeather().

- EVIDENCE:

Use HTTPS for API requests.
Handle failed network requests.
Handle missing weather data.
Display an appropriate error message instead of leaving the loading message.
- WHO IT AFFECTS:
Visitors checking current weather information.
- ROOT CAUSE:
External API requests need more reliable error handling.

- SEVERITY:
Medium.