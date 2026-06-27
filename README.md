

# HelpHub — nodejs app 
> HelpHub — Customer Support Ticket & Knowledge Base Platform

## Tech Stack

* Node.js
* Express.js
* Database (MongoDB)
* JWT Authentication

---

## Prerequisites

* Node.js >= 24
* npm >= 11.3

---

## Getting Started

### Clone the repository

```bash
git clone https://github.com/darshanpatel30/nodejs
cd nodejs
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root.

```env
DBURL=
PORT=
STAFFINVITATIONCODE=
ADMINACTIVATIONCODE=
JWTSECRET=
JSONEXPIRY='
```

### Start the application

Development

```bash
npm start
```

Production

```bash
npm start
```
---

## Project Structure

```text
src/
├── config/
├── controller/
├── middleware/
├── models/
├── router/
├── app.js
└── index.js
```

---

## API Documentation

Document all implemented endpoints.

| Method | Endpoint           | Description        |
| ------ | ------------       | ------------------ |
| POST   | //api/auth/register| Create resource    |
| POST   | //api/auth/login   | Get auth token using credential |
| GET    | //api/auth/me/:id  | Get resource by ID |
| GET    | /api/clients/      | Get client data    |

---

## Scripts

| Command         | Description            |
| --------------- | ---------------------- |   |
| `npm start`      | Run tests              |