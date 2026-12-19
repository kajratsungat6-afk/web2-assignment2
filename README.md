# Premier Pulse

A web application about the **English Premier League**: league table, fixtures, club profiles and top scorers. This repository holds the work for *Web Technologies 2 (Back End)*.

- **Assignment 1** - plain Node.js server (`http`, `fs`, `path`).
- **Assignment 2** (this version) - the same project rewritten with **Express** (middleware, routes + controllers, contact form saved to JSON).

Repository: https://github.com/YOUR-USERNAME/premier-pulse

## Team

| Full name | Group | Contribution |
|-----------|-------|--------------|
| Student One | IT-0000 | e.g. app.js, middleware, README |
| Student Two | IT-0000 | e.g. routes and controllers, search and item pages |
| Student Three | IT-0000 | e.g. contact form, validation, saving to JSON, CSS |

## Install and run

Requirements: Node.js 24 LTS or newer (`node -v`).

```bash
git clone <repo-url>
cd premier-pulse
npm install        # installs Express
npm start          # or: node app.js
```

Open http://localhost:3000. Another port: `PORT=4000 npm start` (PowerShell: `$env:PORT=4000; npm start`).

## Routes

| Method | Route | Description | Status |
|--------|-------|-------------|--------|
| GET | `/` | Home page | 200 |
| GET | `/about` | Team and project info | 200 |
| GET | `/contact` | Contact form (name, email, message) | 200 |
| POST | `/contact` | Validates the form and saves it to `data/messages.json` | 201 / 400 |
| GET | `/search?q=...` | Shows the value of query parameter `q` | 200 / 400 if `q` is missing or empty |
| GET | `/item/:id` | Shows the value of route parameter `id` | 200 |
| GET | `/style.css` | Static file from `public/` (`express.static`) | 200 |
| any | other paths | 404 page (`app.use()`) | 404 |

Validation (400): `name`, `email` and `message` are required and the email must have a valid format. Every valid message is appended to `data/messages.json`; old messages are kept.

## Middleware (in order)

1. `middleware/logger.js` - logs method + URL of every request
2. `express.static()` - serves `public/`
3. `express.urlencoded({ extended: true })` - parses form data into `req.body`
4. 404 handler (`app.use`) and an error handler (500) at the end

## Project structure

```
premier-pulse/
├── public/style.css
├── views/            index, about, contact, 404, search, item, message (.html)
├── routes/           pageRoutes.js, contactRoutes.js, searchRoutes.js
├── controllers/      pageController.js, contactController.js, searchController.js
├── middleware/logger.js
├── utils/renderView.js   (fills {{placeholders}} in HTML safely)
├── data/messages.json
├── app.js            (only sets up the app)
├── package.json
└── README.md
```

## Use of AI tools

AI assistant (Claude) was used for brainstorming the topic and generating the first draft of the code and page texts. The team reviewed, tested and adapted the code, and every member can explain and modify it at the defense.
