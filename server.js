const dns = require("dns");
dns.setServers(["1.1.1.1", "1.0.0.1"]);
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");



const Task = require("./models/Task");

const app = express();

app.use(express.json());

// Connect MongoDB
const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in .env file!");
    }
  await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully!");  
  } catch (err) {
    console.error("❌ MongoDB Connection Error:");
     console.error(err);
  }
};

connectDB();

// GET All Tasks
app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



// GET Single Task
app.get("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE Task
app.post("/api/tasks", async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE Task
app.put("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE Task
app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});





// const express = require("express");
// const app = express();
// const PORT = 3000;
// app.use(express.json());



//Day 2
// app.get("/api/interns/:id", (req, res) => { 
//   res.json({ id: req.params.id, name: "Sample Intern" });
// });

// app.get("/api/search", (req, res) => {
//    res.json({ query: req.query.q }); 
// });

// app.use((req, res, next) => { 
//   console.log(`${req.method} ${req.url}`); next(); 
// });

// app.get("/", (req, res) => {
//   res.send("Welcome to GrowthLift API"); 
// });

// app.get("/About", (req, res) => { 
//   res.send("This is the About Page"); 
// });






// Day 3
//  let tasks = [ 
//   { id: 1, title: "Learn Express", done: false }, 
//   { id: 2, title: "Build REST API", done: false } 
// ]

// app.get("/api/tasks", (req, res) => {
//   res.json(tasks);
// });

// app.get("/api/tasks/:id", (req, res) => { 
//   const task = tasks.find(t => t.id === parseInt(req.params.id)); 
//   if (!task) 
//     return res.status(404).json(
//      { message: "Task not found" });
//       res.json(task); });

// app.post("/api/tasks", (req, res) => { 
//   const newTask = { 
//     id: tasks.length + 1, title: req.body.title, done: false }; 
//     tasks.push(newTask); res.status(201).json(newTask); 
//   });
  
// app.put("/api/tasks/:id", (req, res) => {
//   console.log(req.body);
//   const task = tasks.find(t => t.id === parseInt(req.params.id));
//   if (!task) 
//     return res.status(404).json({ message: "Not found" });
//   task.title = req.body.title;
//   task.done = req.body.done;
//   res.json(task);
// });

// app.delete("/api/tasks/:id", (req, res) => { 
//   tasks = tasks.filter(t => t.id !== parseInt(req.params.id)); 
//     res.status(204).send(); });
     
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`)
// })