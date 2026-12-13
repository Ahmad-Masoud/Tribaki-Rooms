# Tribaki Rooms

A real-time collaborative text editor. Create a room, share the key with a friend (or a whole group), and start typing together. Everyone sees changes as they happen.

I built this to understand what it actually takes to make something feel "live": keeping several people's edits in sync, not losing their work, and still having a clean, boring-in-a-good-way backend behind it.

## What it does

- **Rooms with a key.** Create a room and you get a unique room key. Anyone with that key can join and edit the same document.
- **Live syncing.** Edits are broadcast to everyone in the room over WebSockets, so there's no refreshing and no "who has the latest version?"
- **Autosave.** Documents are saved to the database as you work, so closing the tab doesn't cost you anything.
- **Accounts.** Sign up and log in with JWT-based authentication. Your rooms and documents belong to you.
- **One-command setup.** The whole stack runs in Docker.

## Tech stack

| Layer | What I used |
|---|---|
| Frontend | Angular, TypeScript, reactive forms |
| Backend | Node.js, Express (REST API) |
| Real-time | Socket.io |
| Auth | JSON Web Tokens (JWT) |
| Database | PostgreSQL |
| Infrastructure | Docker, docker-compose |

## How it works

The REST API handles the "normal" stuff: signing up, logging in, creating and looking up rooms. Once you're inside a room, the Angular client opens a Socket.io connection and joins a channel for that room. When you edit, the change goes to the server, which broadcasts it to everyone else in the same room, and their editors update right away.

Meanwhile the server periodically saves the current state of the document to PostgreSQL, so the room is still there with all its content the next time someone opens it.

The database has three main pieces: **users**, **rooms**, and **documents**, linked so that each room has a document and each room knows who created it.

## Getting started

You'll need [Docker](https://www.docker.com/) and docker-compose installed.

```bash
# 1. Clone the repo
git clone https://github.com/Muhammad-Ahmed-Masoud/tribaki-rooms.git
cd tribaki-rooms

# 2. Set up your environment variables
cp .env.example .env
# then open .env and fill in your own values (see below)

# 3. Start everything
docker-compose up --build
```

Once the containers are up, open the app in your browser (by default at `http://localhost:4200`).

### Environment variables

Here's the kind of thing the `.env` file needs. Adjust the names to match your `.env.example`.

```env
# Database
POSTGRES_USER=your_user
POSTGRES_PASSWORD=your_password
POSTGRES_DB=tribaki_rooms

# Backend
JWT_SECRET=a_long_random_string
PORT=3000
```

Please use a proper random value for `JWT_SECRET`. Don't ship the placeholder.

## Using it

1. Sign up for an account and log in.
2. Create a new room. You'll get a room key.
3. Send the key to someone and have them join with it.
4. Start typing. You'll see each other's changes live.

## Project structure

```
tribaki-rooms/
├── frontend/          # Angular app
├── backend/           # Express API + Socket.io server
├── docker-compose.yml
└── .env.example
```

## What I learned

- Room-based broadcasting with Socket.io is simple to start with, but there's a lot of subtlety in keeping state consistent when multiple people type at once.
- Autosave needs some thought: saving on every keystroke is wasteful, saving too rarely risks losing work.
- Docker-compose makes "it works on my machine" a lot less of a problem, especially with a database in the mix.

## Ideas for what's next

- Smarter conflict handling for simultaneous edits
- Showing who's currently in the room and where their cursor is
- Document history and the ability to roll back
- Rich text formatting
