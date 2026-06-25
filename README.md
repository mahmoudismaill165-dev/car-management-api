# Car Management System

A professional RESTful API for managing car records with user authentication, built using Node.js, Express, and MongoDB.

## Features
- **User Authentication**: Secure registration and login using JWT.
- **Car Management**: Add, view, and delete car records.
- **Security**: Password hashing with bcryptjs and protected routes via middleware.
- **Validation**: Input validation for data integrity.

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- bcryptjs

## How to run
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file and add your `MONGO_URI`, `JWT_SECRET`, and `PORT`.
4. Run `npm run dev` to start the development server.