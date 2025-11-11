const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Example route
app.get("/hello", (req, res) => {
  res.send("Hello from Firebase Backend!");
});

// Export the API
exports.api = functions.https.onRequest(app);
