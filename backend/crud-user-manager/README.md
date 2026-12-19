# CRUD User Manager

A simple user-management app built with Express, EJS, and MongoDB. Users can be created, listed, edited, and deleted.

## Requirements

- Node.js and npm
- MongoDB running locally at `mongodb://localhost:27017/testapp`

## Run locally

From this directory, install dependencies and start the app:

```sh
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). The home page creates users, and **Read User** opens the user list.

## Routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Show the user creation form |
| `POST` | `/create` | Create a user |
| `GET` | `/read` | List users |
| `GET` | `/edit/:id` | Show the edit form |
| `POST` | `/update/:id` | Update a user |
| `GET` | `/delete/:id` | Delete a user |
