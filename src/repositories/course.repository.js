const db = require('../config/db.config');
const Course = require('../models/Course');
const tableName = 'courses';

function insert(course) {
    const query = `INSERT INTO ${tableName}(name) VALUES(?)`;
    db.query(sql, [course.name]);
}

async function selectAll() {
    const query = `SELECT * FROM ${tableName}`;
    const [ data ] = await db.query(query);
    return data.map(course => new Course(course.id, course.name));
}

async function selectById(id) {
    const query = `SELECT * FROM ${tableName} WHERE id = ?`;
    const [ data ] = await db.query(query, [id]);
    if (data.length == 0) return null;
    return new Course(data[0].id, data[0].name);
}

module.exports = { insert, selectAll, selectById };