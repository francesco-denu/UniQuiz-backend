const Course = require('../models/courseModel');
const Degree = require('../models/degreeModel');

class CourseController {
  
  static async getCoursesByDegreeId(req, res) {
    try {
      const { degreeId } = req.params;

      if (!degreeId || isNaN(degreeId)) {
        return res.status(400).json({ error: 'Invalid degree ID' });
      }

      const degreeExists = await Degree.existsById(degreeId)
      if (!degreeExists) {
        return res.status(400).json({ error: 'Degree does not exist' });
      }

      const courses = await Course.getCoursesByDegreeId(parseInt(degreeId));
      return res.status(200).json(courses);
    } catch (error) {
      console.error('Error fetching courses:', error.message);
      return res.status(500).json({ error: 'Server error while fetching courses' });
    }
  }

  static async addCourse(req, res) {
    try {
      const { name, description, degree_id } = req.body;

      if (!degree_id || isNaN(degree_id)) {
        return res.status(400).json({ error: 'Invalid degree ID' });
      }
      if (!name) {
        return res.status(400).json({ error: 'Course name is required' });
      }

      const degreeExists = await Degree.existsById(degree_id)
      if (!degreeExists) {
        return res.status(400).json({ error: 'Degree does not exist' });
      }

      const newCourse = await Course.create({
        name: name.trim(),
        description: description ? description.trim() : '',
        degree_id: parseInt(degree_id),
      });

      return res.status(201).json({
        message: 'Course created successfully',
        course: newCourse,
      });
    } catch (error) {
      console.error('Error adding course:', error.message);
      return res.status(500).json({ error: 'Server error while adding course' });
    }
  }
}

module.exports = CourseController;
