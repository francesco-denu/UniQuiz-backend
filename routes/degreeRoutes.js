const express = require('express');
const router = express.Router();
const DegreeController= require('../controllers/degreeController');

router.get('/getDegrees', DegreeController.getDegrees);
router.post('/addDegree', DegreeController.addDegree);

module.exports = router;
