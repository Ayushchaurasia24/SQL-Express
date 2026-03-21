const { Booking, Bus } = require("../models");

exports.createBooking = async (req, res) => {
  const { userId, busId, seatNumber } = req.body;

  const bus = await Bus.findByPk(busId);

  if (!bus || bus.availableSeats <= 0) {
    return res.status(400).json({ message: "No seats available" });
  }

  const booking = await Booking.create({
    userId,
    busId,
    seatNumber,
  });

  // reduce available seats
  bus.availableSeats -= 1;
  await bus.save();

  res.json(booking);
};