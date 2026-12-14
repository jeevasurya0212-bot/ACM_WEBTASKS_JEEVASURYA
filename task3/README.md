MovieVault – Backend & Database

Project Description

MovieVault is a movie watchlist application. This project extends the React frontend by connecting it to a Node.js and Express backend with a PostgreSQL database.

Users can add, view, update, and delete movies. Movie information is stored persistently in the database.

Technologies Used

React – Frontend

Node.js – Backend runtime

Express.js – REST API framework

PostgreSQL – Database

pg – PostgreSQL connection library

dotenv – Environment variable management

CORS – Cross-Origin Resource Sharing

Project Structure

task3/
├── .env
├── .gitignore
├── db.js
├── server.js
├── schema.sql
├── package.json
└── README.md

Database Setup

Install PostgreSQL.

Create a database named movievault.

Connect to the database.

Run the SQL commands in schema.sql.

The movies table contains:

id – Primary key

title – Movie title

genre – Movie genre

status – Watch status

Environment Variables

Create a .env file in the task3 folder:

DB_USER=postgres
DB_HOST=localhost
DB_NAME=movievault
DB_PASSWORD=your_postgres_password
DB_PORT=5432

Do not upload your actual .env file to GitHub.

Installation

Install the dependencies:

npm install

Start the backend:

npm start

For development:

npm run dev

The backend runs at:

http://localhost:5000

API Endpoints

Method

Endpoint

Description

GET

/movies

Retrieve all movies

POST

/movies

Add a new movie

PUT

/movies/:id

Update a movie

DELETE

/movies/:id

Delete a movie

GET

/test-db

Test database connection

Frontend Integration

The React frontend communicates with the backend using the Fetch API.

The frontend sends HTTP requests to the Express server. The backend processes these requests and interacts with PostgreSQL.

Main Features

Add movies to the watchlist.

Display saved movies.

Edit existing movies.

Delete movies.

Search movies.

Validate user input.

Store movie information persistently using PostgreSQL.

Handle API errors and invalid requests.