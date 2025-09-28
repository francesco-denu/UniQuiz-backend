const pool = require('../config/db');

class Feedback {

  // Add new feedback
  static async addFeedback({ question_id, user_id, feedback }) {
    const query = `
      INSERT INTO feedback (question_id, user_id, feedback)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const values = [question_id, user_id, feedback];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  // Update existing feedback
  static async updateFeedback({ question_id, user_id, feedback }) {
    const query = `
      UPDATE feedback
      SET feedback = $3
      WHERE user_id = $1 AND question_id = $2
      RETURNING *;
    `;
    const values = [user_id, question_id, feedback];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  static async getByQuestionId(question_id) {
    const query = `
      SELECT * FROM feedback
      WHERE question_id = $1
      ORDER BY id ASC;
    `;
    const { rows } = await pool.query(query, [question_id]);
    return rows;
  }

  static async existByUserIDAndQuestionId(user_id, question_id) {
    const query = `
      SELECT 1 FROM feedback
      WHERE user_id = $1 AND question_id = $2
      LIMIT 1;
    `;
    const { rows } = await pool.query(query, [user_id, question_id]);
    return rows.length > 0;
  }
}

module.exports = Feedback;
