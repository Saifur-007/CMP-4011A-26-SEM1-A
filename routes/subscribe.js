const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const router = express.Router();
const subscribersFile = path.join(__dirname, "..", "subscribers.json");

// Read saved sign-ups from JSON file
async function readSubscribers() {
  try {
    const data = await fs.readFile(subscribersFile, "utf8");
    const subscribers = JSON.parse(data);
    if (!Array.isArray(subscribers)) {
      throw new Error("Subscriber data must be a JSON array.");
    }
    return subscribers;
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

// Return saved sign-ups
router.get("/", async (req, res) => {
  try {
    res.json(await readSubscribers());
  } catch (error) {
    console.error("Could not read newsletter sign-ups:", error);
    res.status(500).json({ message: "Could not retrieve newsletter sign-ups." });
  }
});

// Validate a new sign-up and save it unless the email is already used
router.post("/", async (req, res) => {
  const { firstName, lastName, comments, email } = req.body || {};
  const values = [firstName, lastName, comments, email];

  if (values.some(value => value !== undefined && typeof value !== "string")) {
    return res.status(400).json({ message: "Please enter valid form details." });
  }

  const subscriber = {
    firstName: (firstName || "").trim(),
    lastName: (lastName || "").trim(),
    email: (email || "").trim(),
    comments: (comments || "").trim()
  };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscriber.email)) {
    return res.status(400).json({ message: "Please enter a valid email address." });
  }

  try {
    const subscribers = await readSubscribers();
    const emailAlreadyExists = subscribers.some(existing =>
      existing && typeof existing.email === "string" &&
      existing.email.trim().toLowerCase() === subscriber.email.toLowerCase()
    );
    if (emailAlreadyExists) {
      return res.status(409).json({ message: "Email already in use." });
    }

    subscribers.push(subscriber);
    await fs.writeFile(subscribersFile, JSON.stringify(subscribers, null, 2));
    res.status(201).json({ message: "Thanks for signing up. Your details were received." });
  } catch (error) {
    console.error("Could not save newsletter sign-up:", error);
    res.status(500).json({ message: "Your details could not be saved. Please try again." });
  }
});

module.exports = router;
