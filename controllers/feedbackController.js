const Feedback = require('../models/feedbackModel');
const Question = require('../models/questionModel');
const User = require('../models/userModel');

class FeedbackController {

  static async addFeedback(req, res) {
    try {
      const { question_id, user_id, feedback } = req.body;

      if (!question_id || !user_id || !feedback) {
        return res.status(400).json({ error: 'question_id, user_id, and feedback are required' });
      }
      
      const questionExists = await Question.existsById(question_id);
      if (!questionExists) {
        return res.status(400).json({ error: 'Question does not exist' });
      }

      const userExists = await User.existsById(user_id);
      if (!userExists) {
        return res.status(400).json({ error: 'User does not exist' });
      }

      // Check if feedback already exists for this user and question
      const feedbackExists = await Feedback.existByUserIDAndQuestionId(user_id, question_id);

      let savedFeedback;
      if (feedbackExists) {
        // Update existing feedback
        savedFeedback = await Feedback.updateFeedback({ question_id, user_id, feedback });
      } else {
        // Add new feedback
        savedFeedback = await Feedback.addFeedback({ question_id, user_id, feedback });
      }

      res.status(201).json(savedFeedback);
    } catch (err) {
      console.error('Error adding/updating feedback:', err);
      res.status(500).json({ error: 'Server error' });
    }
  }

  static async getFeedbackByQuestionId(req, res) {
    try {
      const { question_id } = req.params;

      const questionExists = await Question.existsById(question_id);
      if (!questionExists) {
        return res.status(400).json({ error: 'Question does not exist' });
      }
      
      const feedbackList = await Feedback.getByQuestionId(question_id);
      res.json(feedbackList);
    } catch (err) {
      console.error('Error fetching feedback:', err);
      res.status(500).json({ error: 'Server error' });
    }
  }
}

module.exports = FeedbackController;
