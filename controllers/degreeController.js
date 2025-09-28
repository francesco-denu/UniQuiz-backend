const Degree = require('../models/degreeModel');

class DegreeController {
  
  static async getDegrees(req, res) {
    try {
      const degrees = await Degree.getAll();
      return res.status(200).json(degrees);
    } catch (error) {
      console.error('Error fetching degrees:', error.message);
      return res.status(500).json({ error: 'Server error while fetching degrees' });
    }
  }

  static async addDegree(req, res) {
    try {
      const { name, description } = req.body;
      const trimmedName = name?.trim();

      if (!trimmedName) {
        return res.status(400).json({ error: 'Degree name is required' });
      }

      const degreeExists = await Degree.existsByName(trimmedName);
      if (degreeExists) {
        return res.status(400).json({ error: 'Degree already exists' });
      }

      const degree = await Degree.create(trimmedName, description);

      return res.status(201).json({
        message: 'Degree created successfully',
        degree,
      });

    } catch (error) {
      console.error('Error adding degree:', error.message);
      return res.status(500).json({ error: 'Server error while adding degree' });
    }
  }
}

module.exports = DegreeController;
