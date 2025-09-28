const express = require('express');
const router = express.Router();
const FeedbackController = require('../controllers/feedbackController');

router.post('/addFeedback', FeedbackController.addFeedback);
router.get('/feedbackByQuestionId/:question_id', FeedbackController.getFeedbackByQuestionId);

module.exports = router;
