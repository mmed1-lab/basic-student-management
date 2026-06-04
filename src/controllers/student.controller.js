const Student = require('../models/Student');
const service = require('../services/school.service');

function addStudent(req, res) {
    const data = req.body;
    const student = new Student(data.id, data.firstName, data.lastName, data.email, data.avatar);
    service.addStudent(student);
    res.status(201).send({
        success: true,
        message: 'created', 
        data: student
    });
}

async function getAllStudents(req, res) {
    const students = await service.getAllStudents();
    res.status(200).send({
        success: true,
        message: `${students.length} student(s)`,
        data: students
    });
}

async function getStudent(req, res) {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        res.status(404).send({
            succes:false,
            message: 'Not Found',
            data: null
        });
        return;
    }

    const student = await service.getStudent(id);
    res.status(200).send({
        succes: true,
        message: '1 student',
        data: student
    });
}

async function getStudentCourses(req, res) {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        res.status(404).send({
            succes:false,
            message: 'Not Found',
            data: null
        });
        return;
    }

    const courses = await service.getStudentCourses(id);
    res.status(200).send({
        succes: true,
        message: `${courses.length} course(s)`,
        data: courses
    });
}

module.exports = {
    addStudent,
    getAllStudents,
    getStudent,
    getStudentCourses
};