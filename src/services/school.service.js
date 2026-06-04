const studentRepository = require('../repositories/student.repository');
const courseRepository = require('../repositories/course.repository');
const studyRepository = require('../repositories/study.repository');

function addStudent(student) {
    studentRepository.insert(student);
}

function addCourse(course) {
    courseRepository.insert(course);
}

function addStudy(study) {
    studyRepository.insert(study);
}

async function getStudent(id) {
    return await studentRepository.selectById(id);
}

async function getCourse(id) {
    return await courseRepository.selectById(id);
}

async function getStudy(id) {
    return await studyRepository.selectById(id);
}

async function getAllStudents() {
    return await studentRepository.selectAll();
}

async function getAllCourses(params) {
    return await courseRepository.selectAll();
}

async function getAllStudies() {
    return await studyRepository.selectAll();
}

async function getStudentsOfCourse(courseId) {
    const studies = await getAllStudies();
    const students = [];

    for (const study of studies) {
        if (study.course.id != courseId) continue;
        students.push(study.student);
    }
    return students;
}

async function getStudentCourses(studentId) {
    const studies = await studyRepository.selectAll();
    const courses = [];

    for (const study of studies) {
        if (study.student.id !== studentId) continue;
        courses.push(study.course);
    }

    return courses;
}

module.exports = {
    addStudent,
    addCourse,
    addStudy,
    getAllStudents,
    getAllCourses,
    getAllStudies,
    getStudentCourses,
    getStudentsOfCourse,
    getStudent,
    getCourse,
    getStudy
};