// Create a new router
const express = require("express");
const router = express.Router();

// Handle the main routes

router.get("/", (req, res) => res.send("Hello World!")); 

router.get("/about", (req, res) => res.send ("<h1>This is the about page</h1>"));

//Contact route
router.get("/contact", (req, res) => res.send ("<h2>Contact Number 1234567<h2>"))

//Date route, in which addresses the date of the date

router.get("/date",(req, res) => {
        const d = new Date("2025-10-22T15:00:00Z");
    res.send(`<h3>Today date is: ${d.toString()}</h3>`);
});
// Export the router object so index.js can access it
module.exports = router;
