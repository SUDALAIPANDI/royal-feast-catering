const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");

router.post("/", async (req, res) => {

    try {

        const booking = new Booking(req.body);

        await booking.save();

        res.status(201).json({
            success: true,
            message: "Booking Saved Successfully",
            booking
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

router.get("/", async (req, res) => {

    try {

        const bookings = await Booking.find().sort({ createdAt: -1 });

        res.json(bookings);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});

module.exports = router;