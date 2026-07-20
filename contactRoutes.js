const express = require("express");
const Contact = require("./Contact");

const router = express.Router();

// ================================
// Send Contact Message
// ================================
router.post("/", async (req, res) => {

    try {

        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const contact = new Contact({
            name,
            email,
            message
        });

        await contact.save();

        res.json({
            success: true,
            message: "Message Sent Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

});

// ================================
// Get All Messages (Optional)
// ================================
router.get("/", async (req, res) => {

    try {

        const messages = await Contact.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            messages
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;