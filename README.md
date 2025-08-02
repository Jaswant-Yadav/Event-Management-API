# 🎉 Event Management System

A full-stack web application that allows users to create, register, and manage events. Built using **React.js**, **Node.js**, **Express.js**, and **PostgreSQL**, and deployed on **Render (Back-end)** & **Vercel(Front-end)**.

---

🌍 Deployment

    Frontend: https://event-management-api-nine.vercel.app/

    Backend: https://backend-event-nr5q.onrender.com

    Database: PostgreSQL hosted on Render


## 🚀 Features

### 👤 Users
- Register & Login (coming soon)
- View list of events
- Register for events
- View registered users for each event

### 📅 Events
- Create new events with name, description, date, time
- View all upcoming events
- Cancel an event
- View event registration statistics

---

## 🛠️ Tech Stack

| Frontend        | Backend       | Database      | Deployment   |
|----------------|---------------|---------------|--------------|
| React.js        | Node.js + Express | PostgreSQL    | Render   + Vercel    |


---

## 📂 Project Structure

📦 event-management-api
├── backend
│ ├── src
│ │ ├── controllers
│ │ ├── models
│ │ ├── routes
│ │ ├── middleware
│ │ ├── utils
│ │ └── index.js
├── frontend
│ ├── public
│ ├── src
│ │ ├── components
│ │ ├── pages
│ │ ├── App.js
│ │ └── index.js


---


---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Jaswant-Yadav/Event-Management-API.git
cd Event-Management-API


2️⃣ Setup PostgreSQL

Create the following tables using pgAdmin or psql:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  time TIME NOT NULL,
  is_cancelled BOOLEAN DEFAULT false
);

CREATE TABLE event_registrations (  user_id INTEGER REFERENCES users(id), 
 event_id INTEGER REFERENCES events(id), 
  PRIMARY KEY (user_id, event_id)
  );

3️⃣ Configure Environment Variables (Backend)

Create .env in /backend:

DATABASE_URL=postgresql://<username>:<password>@<host>:<port>/<dbname>
PORT=5000


4️⃣ Start the Backend

cd backend
npm install
npm start

5️⃣ Start the Frontend

cd frontend
npm install
npm start


🌐 API Endpoints

Method  	Endpoint	          Description

GET	     /events	                 Get all events
GET	     /events/:id	             Get single event with users and details
POST	  /events	                 Create a new event
POST	  /users/:id/register	      Register user for an event
DELETE	  /events/:id/cancel	      Cancel an event
POST	  /users               	      Create a new user
GET	     /users/:id	               Get user by ID



