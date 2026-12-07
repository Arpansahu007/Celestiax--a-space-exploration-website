Celestiax - Space Exploration Website

Celestiax is a small educational website about space exploration. Visitors can explore space missions, satellites, astronauts, and introductory space facts through a set of linked pages. The project also includes interactive examples built with JavaScript and a sample mission data file written in XML.

## Features

- **Home page:** introduces the site, links to each topic, highlights Apollo 11, and demonstrates a small XML example.
- **Missions page:** presents notable missions in a table and lets visitors filter them by mission name, destination, or description.
- **Satellites page:** introduces satellites and examples such as weather satellites, GPS, Hubble, and the International Space Station.
- **Astronauts page:** links to short biographies of notable space explorers.
- **Learn page:** shares basic space facts, includes a 10-question quiz with a score, and demonstrates email-format checking. The email form only checks the entered text; it does not send email.
- **Navigation menu:** can be shown or hidden with a button.
- **Mission XML data:** `missions.xml` contains example mission records with names, destinations, agencies, dates, statuses, and summaries.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Home page and site introduction |
| `missions.html` | Mission table and search field |
| `satellites.html` | Information about satellites and space observatories |
| `astronauts.html` | Introduction to notable astronauts |
| `learn.html` | Space facts, interactive quiz, and email-checking example |
| `style.css` | Shared colors, layout, navigation, tables, images, forms, and message styles |
| `script.js` | Menu toggle, mission filtering, XML example display, quiz scoring, and email-format check |
| `missions.xml` | Sample mission information structured as XML |

## Technologies

- HTML5
- CSS3
- JavaScript
- XML

## Web development practices demonstrated

- Semantic page structure with elements such as `header`, `nav`, `main`, `section`, and `footer`.
- Links between pages, page titles, and a viewport setting for small-screen browsers.
- Shared CSS styling, the CSS box model, Flexbox navigation, and reusable classes.
- JavaScript event listeners for `click`, `input`, `submit`, and `reset` events.
- DOM interaction to filter table rows, update messages, and calculate a quiz score.
- Form handling with `preventDefault()` and basic client-side input checking.
- Accessibility basics such as descriptive image `alt` text, labels for form fields, and `aria-live` regions for changing results.
- Tabular HTML for structured mission information and XML elements for structured sample data.
- External reference links opened in a new tab with `rel="noopener"`.

## Run locally

1. Download or clone this repository.
2. Keep the HTML, CSS, JavaScript, and XML files together in the project folder.
3. Open `index.html` in a web browser.

> **Before publishing or running on another computer:** the HTML files currently refer to `style.css` and `script.js` using an absolute path from the original computer. Change those references to relative paths such as `style.css` and `script.js` so the website works from the repository folder.

## Project note

This is an educational web project. Some pages link to external reference sites for further reading, and some images are loaded from external image URLs, so those links and images require an internet connection.
