const express = require('express');
const router = express.Router();
const ListController = require('../controllers/listController');

router.post('/addList', ListController.addList);
router.get('/getListsByUser/:user_id', ListController.getListsByUser);
router.delete('/deleteList/:id', ListController.deleteList);

module.exports = router;


