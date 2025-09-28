const List = require('../models/listModel');
const User = require('../models/userModel');

class ListController {
  static async addList(req, res) {
    try {
      const { name, user_id } = req.body;

      if (!name || !user_id) {
        return res.status(400).json({ error: 'Name and user_id are required' });
      }

      const userExists = await User.existsById(user_id);
      if (!userExists) {
        return res.status(404).json({ error: 'User not found' });
      }

      const newList = await List.create({ name, user_id });
      res.status(201).json(newList);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
  
  static async getListsByUser(req, res) {
    try {
      const { user_id } = req.params;

      if (!user_id) {
        return res.status(400).json({ error: 'user_id is required' });
      }

      const userExists = await User.existsById(user_id);
      if (!userExists) {
        return res.status(404).json({ error: 'User not found' });
      }

      const lists = await List.getByUser(user_id);
      res.json(lists);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }

  static async deleteList(req, res) {
    try {
      const { id } = req.params;
      if (!id) {
        return res.status(400).json({ error: 'List id is required' });
      }

      const listExists = await List.existsById(id);
      if (!listExists) {
        return res.status(404).json({ error: 'List not found' });
      }

      const deletedList = await List.deleteById(id);
      res.json({ message: 'List deleted successfully', deletedList });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
}

module.exports = ListController;
