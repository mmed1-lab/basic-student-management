const express = require('express');
const controller = require('../controllers/student.controller');

const router = express.Router();

router.get('/', controller.getAllStudents);
router.post('/', controller.addStudent);
router.get('/:id', controller.getStudent);
router.get('/:id/courses', controller.getStudentCourses);


module.exports = router;