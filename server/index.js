const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/bit", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ BIT MongoDB connected"))
.catch(err => console.log("❌ Connection Error: ", err));

// Schema + Model
const Person = mongoose.model(
  "Person",
  new mongoose.Schema({ 
      name: String, 
      age: Number,
      email: String,
      phone: String,
      department: String
  }),
  "students"
);

// ====== ROUTES ======

// Read all students
app.get("/", async (_req, res) => {
    try {
        const people = await Person.find().sort({ name: 1 });
        res.json(people);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Create student
app.post("/", async (req, res) => {
    try {
        const person = await Person.create({
            name: req.body.name,
            age: Number(req.body.age),
            email: req.body.email,
            phone: req.body.phone,
            department: req.body.department
        });
        res.status(201).json(person);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Update student
app.put("/:id", async (req, res) => {
    try {
        const updated = await Person.findByIdAndUpdate(
            req.params.id,
            { 
                name: req.body.name, 
                age: Number(req.body.age),
                email: req.body.email,
                phone: req.body.phone,
                department: req.body.department
            },
            { new: true }
        );
        if (!updated) return res.status(404).json({ error: "Student not found" });
        res.json(updated);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Delete student
app.delete("/:id", async (req, res) => {
    try {
        const deleted = await Person.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: "Student not found" });
        res.json({ message: "Student deleted" });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});


// Start server
app.listen(4000, () => console.log("🚀 Server is running on http://localhost:4000"));
