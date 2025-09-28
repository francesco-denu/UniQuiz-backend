const Answer = require('../models/answerModel');
const User = require('../models/userModel');
const Question = require('../models/questionModel');

class AnswerController {

  static async addAnswer(req, res) {
    try {
      const { question_id, user_id, answer } = req.body;

      if (!question_id || !user_id || !answer) {
        return res.status(400).json({ error: 'question_id, user_id, and answer are required' });
      }

      const userExists = await User.existsById(user_id);
      if (!userExists) {
        return res.status(404).json({ error: 'User not found' });
      }

      const questionExists = await Question.existsById(question_id);
      if (!questionExists) {
        return res.status(404).json({ error: 'Question not found' });
      }

      // check if the user already answered the question, if yes just update the answer
      let newAnswer;
      const alreadyAnswered = await Answer.exists(question_id, user_id);
      if (alreadyAnswered){
        newAnswer = await Answer.updateAnswer({ question_id, user_id, answer});
      }else{
        newAnswer = await Answer.addAnswer({ question_id, user_id, answer });
      }

      res.status(201).json(newAnswer);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }

  static async getAnswersByQuestion(req, res) {
    try {
      const { question_id } = req.params;
      // check that question exist
      const answers = await Answers.getByQuestion(question_id);
      res.json(answers);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }

  static async getAnswersByUser(req, res) {
    try {
      const { user_id } = req.params;
      // check user exists
      const answers = await Answer.getByUser(user_id);
      res.json(answers);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
}

module.exports = AnswerController;
