# Express Tutorial

A simple Express.js demo application with a REST API and Bootstrap frontend.

https://www.youtube.com/watch?v=ha_leEpnT30

## Features

- Express.js server with REST API endpoints
- Product management (CRUD operations)
- CORS enabled for cross-origin requests
- Bootstrap-styled frontend
- Auto-reload with nodemon during development

## Installation

```bash
npm install
```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on http://localhost:3000

## API Endpoints

### General Routes
- `GET /` - Welcome message
- `GET /about` - About page
- `GET /message` - Get a message from the backend
- `POST /message` - Send a message to the backend

### Product Routes
- `GET /products` - Get all products
- `GET /products/special` - Get special products
- `GET /products/:id` - Get a specific product by ID
- `POST /products` - Create a new product

## Frontend

Open `index.html` in a browser (using Live Server or similar) to access the frontend interface.

The frontend includes:
- A button to fetch messages from the backend
- A form to add new products

## Project Structure

```
express-tutorial/
├── server.js           # Main Express server
├── product.js          # Product routes and logic
├── index.html          # Frontend interface
├── package.json        # Dependencies and scripts
└── readme.md          # This file
```

## Dependencies

- **express**: Web framework for Node.js
- **cors**: Enable CORS with various options
- **nodemon** (dev): Auto-restart server on file changes
