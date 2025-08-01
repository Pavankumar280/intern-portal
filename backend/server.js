const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "../frontend/public")));

const dummyData = {
  name: "Pavan Sonune",
  referralCode: "pavan2025",
  totalDonations: 1200,
  rewards: ["Bronze Badge", "Gift Voucher"]
};

app.get("/api/intern", (req, res) => {
  res.json(dummyData);
});

app.get("/api/leaderboard", (req, res) => {
  res.json([
    { name: "Pavan", donations: 1200 },
    { name: "Amit", donations: 900 },
    { name: "Sara", donations: 750 }
  ]);
});

app.get("/", (req, res) => res.render(path.join(__dirname, "../frontend/views/login.ejs")));
app.get("/dashboard", (req, res) => res.render(path.join(__dirname, "../frontend/views/dashboard.ejs")));
app.get("/leaderboard", (req, res) => res.render(path.join(__dirname, "../frontend/views/leaderboard.ejs")));

app.listen(5000, () => console.log("Server running on port 5000"));
