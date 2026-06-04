const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const params = {
    host: process.env.DB_HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DB_NAME
};

const db = mysql.createPool(params);
module.exports = db;