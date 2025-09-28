const express = require('express');
const router = express.Router();
const CourseController = require('../controllers/courseController');

router.get('/getCoursesByDegreeId/:degreeId', CourseController.getCoursesByDegreeId);
router.post('/addCourse', CourseController.addCourse);
//router.post('/createCourse', authMiddleware, roleMiddleware('admin'), CourseController.createCourse);

module.exports = router;
