const db = require('../config/db.config');
const Study = require('../models/Study');
const studentRepository = require('./student.repository');
const courseRepository = require('./course.repository');
const tableName = 'study';

function insert(study) {
    const query = `INSERT INTO ${tableName}(student_id, course_id, study_date)
                    VALUES (?, ?, ?)`;
    
    db.query(query, [study.student.id, study.course.id, study.date]);
}

async function selectAll() {
    const query = `SELECT * FROM ${tableName}`;
    const [ data ] = await db.query(query);
    const study = await Promise.all(data.map(async (obj) => {
        const student = await studentRepository.selectById(obj.student_id);
        const course = await courseRepository.selectById(obj.course_id);
        return new Study(obj.id, student, course, obj.study_date);
    }));

    return study;
}

async function selectById(id) {
    const query = `SELECT * FROM ${tableName} WHERE id = ?`;
    const [ data ] = await db.query(query, [id]);
    if (data.length == 0) return null;
    const student = await studentRepository.selectById(data.student_id);
    const course = await courseRepository.selectById(data.course_id);
    const [ study ] = data;
    return new Study(study.id, student, course, study.study_date);
}

module.exports = { insert, selectAll, selectById };