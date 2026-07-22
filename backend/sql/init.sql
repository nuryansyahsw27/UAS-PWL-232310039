CREATE TABLE IF NOT EXISTS users(

    id SERIAL PRIMARY KEY,

    email VARCHAR(100) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL,

    role VARCHAR(20) DEFAULT 'admin',

    created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE IF NOT EXISTS servers(

    id SERIAL PRIMARY KEY,

    hostname VARCHAR(100) NOT NULL,

    ip_address VARCHAR(50) NOT NULL,

    environment VARCHAR(50),

    created_at TIMESTAMP DEFAULT NOW()

);