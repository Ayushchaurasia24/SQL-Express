CREATE DATABASE bus_booking;
USE bus_booking;

CREATE TABLE IF NOT EXISTS Users(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255),
    email VARCHAR(255)
);

-- CREATE TABLE Buses (
--     id PRIMARY KEY AUTO_INCREMENT,
--     busNumber VARCHAR(50),
--     totalSeats INT,
--     availableSeats INT
-- );

-- CREATE TABLE Bookings (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     seatNumber INT
-- );

-- CREATE TABLE Payments (
--     id INT PRIMARY KEY AUTO_INCREMENT,
--     amountPaid DECIMAL(10,2),
--     paymentStatus VARCHAR(50)
-- );