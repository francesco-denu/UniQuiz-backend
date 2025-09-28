const Question = require('../models/questionModel');
const Course = require('../models/courseModel');
const User = require('../models/userModel');

class QuestionController {

  static async getQuestionsByCourseId(req, res) {
    try {
      const { course_id } = req.params;

      if (!course_id) {
        return res.status(400).json({ error: 'Course ID is required' });
      }

      const courseExists = await Course.courseExists(course_id);
      if (!courseExists) {
        return res.status(404).json({ error: 'Course not found' });
      }

      const questions = await Question.getByCourseId(course_id);

      return res.status(200).json(questions);
    } catch (err) {
      console.error('Error fetching questions by course ID:', err.message);
      return res.status(500).json({ error: 'Server error' });
    }
  }


  static async getRandomQuestionByCourseId(req, res) {
    try {
      const { course_id } = req.params;

      if (!course_id) {
        return res.status(400).json({ error: 'Course ID is required' });
      }

      const question = await Question.getRandomByCourseId(course_id);

      if (!question) {
        return res.status(404).json({ error: 'No questions found for this course' });
      }

      return res.status(200).json(question);
    } catch (err) {
      console.error('Error fetching random question:', err.message);
      return res.status(500).json({ error: 'Server error' });
    }
  }


  static async addQuestion(req, res) {
    try {
      const { course_id } = req.body;

      if (!course_id) {
        return res.status(400).json({ error: 'Course ID is required' });
      }

      const courseExists = await Course.courseExists(course_id);
      if (!courseExists) {
        return res.status(404).json({ error: 'Course not found' });
      }

      const newQuestion = await Question.addQuestion(req.body);

      return res.status(201).json({
        message: 'Question added successfully',
        question: newQuestion,
      });
      
    } catch (err) {
      console.error('Error adding question:', err.message);
      return res.status(500).json({ error: 'Server error' });
    }
  }

  static async getIncorrectQuestions(req, res) {
    try {
      const { user_id, course_id } = req.params;

      if (!user_id || !course_id) {
        return res.status(400).json({ error: 'User ID and Course ID are required' });
      }

      const userExists = await User.existsById(user_id);
      if (!userExists) {
        return res.status(404).json({ error: 'User not found' });
      }

      const courseExists = await Course.courseExists(course_id);
      if (!courseExists) {
        return res.status(404).json({ error: 'Course not found' });
      }

      const questions = await Question.getIncorrectQuestionsByUserAndCourse(user_id, course_id);

      return res.status(200).json(questions);
    } catch (err) {
      console.error('Error fetching incorrect questions:', err.message);
      return res.status(500).json({ error: 'Server error' });
    }
  }


  static async getUnansweredQuestions(req, res) {
    try {
      const { user_id, course_id } = req.params;

      if (!user_id || !course_id) {
        return res.status(400).json({ error: 'User ID and Course ID are required' });
      }

      const userExists = await User.existsById(user_id);
      if (!userExists) {
        return res.status(404).json({ error: 'User not found' });
      }

      const courseExists = await Course.courseExists(course_id);
      if (!courseExists) {
        return res.status(404).json({ error: 'Course not found' });
      }

      const questions = await Question.getUnansweredQuestionsByUserAndCourse(user_id, course_id);

      return res.status(200).json(questions);
    } catch (err) {
      console.error('Error fetching unanswered questions:', err.message);
      return res.status(500).json({ error: 'Server error' });
    }
  }



}

module.exports = QuestionController;
