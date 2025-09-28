const express = require('express');
const router = express.Router();
const AnswerController = require('../controllers/answerController');

router.post('/addAnswer', AnswerController.addAnswer);
router.get('/answersByQuestion/:question_id', AnswerController.getAnswersByQuestion);
router.get('/answersByUser/:user_id', AnswerController.getAnswersByUser);

module.exports = router;
