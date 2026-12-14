ACM WebSIG Recruitment Tasks

This repository contains my work for the ACM WebSIG recruitment tasks. Through these tasks, I learned Git and GitHub, developed a frontend web application using React, and built a backend with a PostgreSQL database.

Task 1 – Git and GitHub

Learned the fundamentals of Git and GitHub and practised managing a project repository.

Concepts covered:

Git basics and version control

Creating and managing repositories

Staging and committing changes

Working with Git commands

Pushing changes to GitHub

Repository management

Task 2 – Frontend Development

MovieVault – Movie Watchlist

MovieVault is a web application that allows users to manage their personal movie watchlist.

Technologies used:

React

Vite

JavaScript

HTML

CSS

Features:

Add movies to the watchlist

View saved movies

Edit movie details

Delete movies

Search for movies

Input validation

Success and error notifications

Responsive user interface

Live Website:
https://acm-webtasks-jeevasurya.vercel.app

Task 3 – Backend and Database

Extended MovieVault by developing a backend and connecting it to a PostgreSQL database.

Technologies used:

Node.js

Express.js

PostgreSQL

Neon Database

REST API

Fetch API

Features:

Created a PostgreSQL database to store movie details.

Developed REST API endpoints for CRUD operations.

Connected the React frontend to the backend.

Implemented input validation and error handling.

Deployed the backend using Render.

Used Neon for cloud database hosting.

API Endpoints:

GET /movies – Retrieves all movies.

POST /movies – Adds a new movie.

PUT /movies/:id – Updates the details of an existing movie.

DELETE /movies/:id – Deletes a movie.

GET /test-db – Checks the database connection.

Backend URL:
https://movievault-backend-haku.onrender.com

Repository Structure

ACM_WEBTASKS_jeevasurya/
│
├── task1/
│
├── task2/
│   └── movievault-app/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── ...
│
├── task3/
│   ├── server.js
│   ├── db.js
│   ├── schema.sql
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── README.md

Documentation

Separate documentation is maintained to provide a clearer explanation of the individual tasks, including their implementation, technologies, setup instructions, and important concepts.

The detailed backend documentation is available in task3/README.md.

Running the Project Locally

Frontend

cd task2/movievault-app
npm install
npm run dev

Backend

cd task3
npm install

Create a .env file with your database connection string:

DATABASE_URL=your_database_connection_string

Start the backend:

npm run dev

Learning Outcomes

Through these tasks, I gained practical experience in:

Version control using Git and GitHub.

Building user interfaces using React.

Managing components and state in React.

Developing REST APIs using Node.js and Express.

Designing and working with PostgreSQL databases.

Connecting frontend applications with backend services.

Testing and deploying a full-stack web application.
