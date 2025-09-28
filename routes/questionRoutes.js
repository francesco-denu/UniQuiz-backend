const express = require('express');
const router = express.Router();
const QuestionController = require('../controllers/questionController');

router.get('/course/:course_id', QuestionController.getQuestionsByCourseId);
router.get('/course/:course_id/random', QuestionController.getRandomQuestionByCourseId);
router.post('/addQuestion', QuestionController.addQuestion);
router.get('/mistaken/:course_id/:user_id', QuestionController.getIncorrectQuestions);
router.get('/unseen/:course_id/:user_id', QuestionController.getUnansweredQuestions);

module.exports = router;


