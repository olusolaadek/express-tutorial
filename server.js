const cors = require("cors");
const express = require("express");
const productRoutes = require("./product");

const app = express();
app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

app.use((req, res, next) => {
  // Custom middleware
  console.log("Middleware executed");
  next();
});
app.use(express.json()); // Middleware to parse JSON bodies
app.use("/products", productRoutes); // Use product routes

const port = 3000;

app.get("/", (req, res) => {
  res.json({ message: "Hello, World! from express" });
});
app.get("/about", (req, res) => {
  res.json({ message: "This is the about page." });
});

app.get("/message", (req, res) => {
  res.json({ message: "Hello from Express backend 👋" });
});
app.post("/message", (req, res) => {
  const { name, message } = req.body;
  console.log(`Received message from ${name}: ${message}`);
  res.json({ status: "Message received" });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
