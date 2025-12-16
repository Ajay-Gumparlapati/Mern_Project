
# Mini Event Platform (MERN)

## Features
- JWT Auth
- Event CRUD
- RSVP with capacity & concurrency handling

## RSVP Logic
Uses MongoDB atomic findOneAndUpdate to prevent overbooking.

## Run Locally
cd server && npm install && npm start
cd client && npm install && npm start
