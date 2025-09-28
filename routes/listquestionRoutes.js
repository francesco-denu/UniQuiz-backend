const express = require('express');
const router = express.Router();
const ListQuestionController = require('../controllers/listquestionController');

router.post('/addQuestionToList', ListQuestionController.addQuestionToList);
router.get('/getQuestionsByList/:list_id', ListQuestionController.getQuestionsByList);

module.exports = router;
