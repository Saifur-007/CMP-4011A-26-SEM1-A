const express = require("express");
const path = require("path");
const subscribeRouter = require("./routes/subscribe");

const app = express();
const port = 3000;

// Newsletter API
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/api/subscribers", subscribeRouter);

// Get website files
app.use(express.static(path.join(__dirname, "public")));

// Starts local web server
app.listen(port, () => {
  console.log(`listening on port ${port}!`);
});
