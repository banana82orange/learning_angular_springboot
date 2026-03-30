-- table: bookings
CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    concert_id INT NOT NULL,
    seat_id INT NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, CONFIRMED, CANCELLED
    payment_status VARCHAR(20) DEFAULT 'UNPAID', -- UNPAID, PAID, REFUNDED
    created_at TIMESTAMP DEFAULT NOW()
);

-- table: booking_log
CREATE TABLE IF NOT EXISTS booking_log (
    id SERIAL PRIMARY KEY,
    booking_id INT REFERENCES bookings(id),
    action VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);