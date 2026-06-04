const db = require('../config/db.config');
const Student = require('../models/Student');
const tableName = 'students';

async function insert(student) {
    const query = `INSERT INTO ${tableName}(first_name, last_name, email, avatar) 
                    VALUES (?, ?, ?, ?)`;
    
    const rs = await db.query(query, [student.firstName, student.lastName, student.email, student.avatar]);
    console.log(rs);
}

async function selectAll() {
    const query = `SELECT * FROM ${tableName}`;
    const [ data ] = await db.query(query);
    return data.map(student => new Student(student.id, student.first_name, student.last_name, student.email, student.avatar));
}

async function selectById(id) {
    const query = `SELECT * FROM ${tableName} WHERE id = ?`;
    const [ data ] = await db.query(query, [id]);
    if (data.length === 0) return null;
    return new Student(data[0].id, data[0].first_name, data[0].last_name, data[0].email, data[0].avatar);
}

module.exports = { insert, selectAll, selectById };
