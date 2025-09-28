const pool = require('../config/db');

class Course {

  static async courseExists(courseId) {
    const query = `SELECT id FROM course WHERE id = $1`;
    const values = [courseId];
    const { rows } = await pool.query(query, values);
    return rows.length > 0;
  }
 
  static async getCoursesByDegreeId(degreeId) {
    const query = `
        SELECT * FROM course
        WHERE degree_id = $1
        ORDER BY name ASC;
    `;
    const values = [degreeId];

    const { rows } = await pool.query(query, values);
    return rows;
  }


  static async create({ name, description, degree_id }) {
    const query = `
      INSERT INTO course (name, description, degree_id)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const values = [name, description, degree_id];
    const { rows } = await pool.query(query, values);
    return rows[0]; 
  }
}

module.exports = Course;
