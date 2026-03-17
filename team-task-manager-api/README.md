# Team Task Manager API

Deployed  Link: https://team-task-manager-api-0u49.onrender.com

A simple REST API for managing team tasks built with Node.js, Express, and MongoDB.

## Features

- User authentication using JWT
- Secure password hashing with bcrypt
- Task CRUD operations
- Status validation (todo, in-progress, done)
- Authorization (only task creator can modify)
- Pagination support
- Task search by title
- Status filtering
- Role based access (admin)

## Tech Stack

Node.js  
Express.js  
MongoDB + Mongoose  
JWT Authentication  
Bcrypt Password Hashing  

## Installation

1. Clone repository

git clone https://github.com/Krishkumar2005/team-task-manager-api.git

2. Install dependencies

npm install

3. Create .env file

PORT=5000  
MONGO_URI=your mongodb uri/task-manager?retryWrites=true&w=majority 

JWT_SECRET=your_secret  

4. Start server

npm run dev

Server runs at

http://localhost:5000

## API Endpoints

### Authentication

POST /auth/register  
POST /auth/login  

### Tasks

POST /tasks  
GET /tasks  
GET /tasks/:id  
PUT /tasks/:id  
DELETE /tasks/:id 
GET /tasks/admin/all 

## Bonus Features

- Pagination
- Search by title
- Status filtering
- Role based access

## Testing

Use Postman collection : https://bold-resonance-975193.postman.co/workspace/My-Workspace~7a3d5551-9967-4861-8f8e-05a98098bf69/collection/34694901-953b5346-baac-4c5c-a986-3b624b7c08e8?action=share&source=copy-link&creator=34694901.
