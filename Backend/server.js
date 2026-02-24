const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Simple Schema
const UserSchema = new mongoose.Schema({
    name: String,
    message: String
});

const User = mongoose.model("User", UserSchema);

// Route
app.get("/api/data", async (req, res) => {
    const data = await User.find();
    res.json(data);
});

// Add sample data
app.get("/api/add", async (req, res) => {
    await User.create({
        name: "Prathamesh",
        message: "Hello from Backend!"
    });
    res.send("Data Added");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));