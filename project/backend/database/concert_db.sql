-- table: concerts
CREATE TABLE IF NOT EXISTS concerts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,
    venue VARCHAR(100)
);

-- table: seats
CREATE TABLE IF NOT EXISTS seats (
    id SERIAL PRIMARY KEY,
    concert_id INT REFERENCES concerts(id),
    seat_number VARCHAR(10) NOT NULL,
    status VARCHAR(20) DEFAULT 'AVAILABLE' -- AVAILABLE, RESERVED, SOLD
);

-- table: inventory_log (optional)
CREATE TABLE IF NOT EXISTS inventory_log (
    id SERIAL PRIMARY KEY,
    seat_id INT REFERENCES seats(id),
    action VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW()
);