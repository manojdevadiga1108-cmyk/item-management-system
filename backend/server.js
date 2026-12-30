
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import Item model
const Item = require("./models/Item");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Item Management Backend is Running!");
});

// POST API - Add Item
app.post("/api/items", async (req, res) => {
    try {
        const newItem = new Item({
            name: req.body.name,
            category: req.body.category,
            quantity: req.body.quantity,
            price: req.body.price
        });

        const savedItem = await newItem.save();

        res.status(201).json({
            message: "Item added successfully",
            item: savedItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding item",
            error: error.message
        });
    }
});

// GET API - Fetch All Items
app.get("/api/items", async (req, res) => {
    try {
        const items = await Item.find();

        res.status(200).json(items);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching items",
            error: error.message
        });
    }
});

 // PUT API - Update Item
app.put("/api/items/:id", async (req, res) => {
    try {
        const updatedItem = await Item.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                category: req.body.category,
                quantity: req.body.quantity,
                price: req.body.price
            },
            { new: true, runValidators: true }
        );

        if (!updatedItem) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item updated successfully",
            item: updatedItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating item",
            error: error.message
        });
    }
});


 // DELETE API - Delete Item
app.delete("/api/items/:id", async (req, res) => {
    try {
        const deletedItem = await Item.findByIdAndDelete(
            req.params.id
        );

        if (!deletedItem) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        res.status(200).json({
            message: "Item deleted successfully",
            item: deletedItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting item",
            error: error.message
        });
    }
});


// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});
