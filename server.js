const express = require("express");
const app = express();
const cors = require("cors");
const db = require("./db");

app.use(cors());
app.use(express.json());

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  db.run(
    "INSERT INTO contacts(name,email,message) VALUES (?,?,?)",
    [name, email, message],
    err => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
});

app.listen(5000, () => console.log("API running on port 5000"));
