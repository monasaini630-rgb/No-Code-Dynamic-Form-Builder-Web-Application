const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/formbuilder");

const Form = mongoose.model("Form", {
  title: String,
  fields: Array
});

const Response = mongoose.model("Response", {
  data: Object,
  date: { type: Date, default: Date.now }
});

app.post("/forms", async (req, res) => {
  const form = new Form(req.body);
  await form.save();
  res.send("Form Saved");
});

app.get("/forms", async (req, res) => {
  const forms = await Form.find();
  res.json(forms);
});

app.post("/responses", async (req, res) => {
  const response = new Response({ data: req.body });
  await response.save();
  res.send("Response Saved");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
