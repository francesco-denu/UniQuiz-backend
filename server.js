const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const degreeRoutes = require('./routes/degreeRoutes');
const courseRoutes = require('./routes/courseRoutes');
const questionRoutes = require('./routes/questionRoutes');
const listRoutes = require('./routes/listRoutes');
const listquestionRoutes = require('./routes/listquestionRoutes');
const answerRoutes = require('./routes/answerRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

const app = express();
app.use(cors()); // Later it will need to be restricted !!!
app.use(express.json()); // parses incoming JSON requests

app.use('/api/auth', authRoutes);
app.use('/api/degree', degreeRoutes);
app.use('/api/course', courseRoutes);
app.use('/api/question', questionRoutes);
app.use('/api/list', listRoutes);
app.use('/api/listquestion', listquestionRoutes);
app.use('/api/answer', answerRoutes);
app.use('/api/feedback', feedbackRoutes);

const PORT = 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
