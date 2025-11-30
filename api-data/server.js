const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let records = [];

// ADD DATA USING GET QUERY
app.get("/data-add", (req, res) => {
  const { datetime, voltage, DG } = req.query;

  if (!datetime || !voltage || !DG) {
    return res.status(400).json({ message: "Missing parameters" });
  }

  const newRecord = {
    id: Date.now(),
    datetime,
    voltage,
    DG
  };

  records.push(newRecord);

  res.json({ message: "Data added", data: newRecord });
});

// SHOW ALL DATA
app.get("/data", (req, res) => {
  res.json(records);
});

// UPDATE DATA
app.put("/data/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { voltage, DG } = req.query;

  const index = records.findIndex(r => r.id === id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  if (voltage) records[index].voltage = voltage;
  if (DG) records[index].DG = DG;

  res.json({ message: "Updated", data: records[index] });
});

// DELETE DATA
app.delete("/data/:id", (req, res) => {
  const id = parseInt(req.params.id);
  records = records.filter(r => r.id !== id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("API running on port 3000"));
