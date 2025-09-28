const ListQuestion = require('../models/listquestionModel');
const List = require('../models/listModel');
const Question = require('../models/questionModel');

class ListQuestionController {
  
  static async addQuestionToList(req, res) {
    try {
      const { list_id, question_id } = req.body;

      if (!list_id || !question_id) {
        return res.status(400).json({ error: 'list_id and question_id are required' });
      }

      const listExists = await List.existsById(list_id);
      if (!listExists) {
        return res.status(404).json({ error: 'List not found' });
      }

      const questionExists = await Question.existsById(question_id);
      if (!questionExists) {
        return res.status(404).json({ error: 'Question not found' });
      }

      const entryExists = await ListQuestion.entryExists(list_id, question_id);
      if (entryExists) {
        return res.status(404).json({ error: 'Entry already exists' });
      }

      const result = await ListQuestion.addQuestion(list_id, question_id);
      res.status(201).json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }

  static async getQuestionsByList(req, res) {
    try {
      const { list_id } = req.params;

      // add check that list exist

      const questions = await ListQuestion.getQuestionsByList(list_id);
      res.json(questions);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
    
}

module.exports = ListQuestionController;
