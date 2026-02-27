require("dotenv").config();

const { createApp } = require("./app");
const { optional } = require("./config/env");

const port = Number(optional("PORT", "3000"));

const app = createApp();

app.listen(port, () => {
  // Keep logs minimal but helpful for local dev
  console.log(`restaurant-map-api listening on port ${port}`);
});

