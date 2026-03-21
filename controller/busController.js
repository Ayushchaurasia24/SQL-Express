const Bus = require('../models/bus');

// CREATE
exports.createBus = async (req, res) => {
    const bus = await Bus.create(req.body);
    res.json(bus);
};

// FILTER (available seats > given number)
exports.getAvailableBuses = async (req, res) => {
    const seats = req.params.seats;

    const buses = await Bus.findAll({
        where: {
            availableSeats: {
                [require('sequelize').Op.gt]: seats
            }
        }
    });

    res.json(buses);
};