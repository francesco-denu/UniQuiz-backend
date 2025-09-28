const pool = require('../config/db');

class Answer {

  static async addAnswer({ question_id, user_id, answer }) {
    const query = `
      INSERT INTO answer (question_id, user_id, answer)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
    const values = [question_id, user_id, answer];

    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  static async getByQuestion(question_id) {
    const query = `
      SELECT * FROM answer
      WHERE question_id = $1
      ORDER BY id ASC;
    `;
    const { rows } = await pool.query(query, [question_id]);
    return rows;
  }

  static async getByUser(user_id) {
    const query = `
      SELECT * FROM answer
      WHERE user_id = $1
      ORDER BY id ASC;
    `;
    const { rows } = await pool.query(query, [user_id]);
    return rows;
  }

  static async exists(question_id, user_id) {
    const query = `
      SELECT 1 FROM answer
      WHERE question_id = $1 AND user_id = $2
      LIMIT 1;
    `;
    const { rows } = await pool.query(query, [question_id, user_id]);
    return rows.length > 0;
  }

  static async updateAnswer({ question_id, user_id, answer }) {
    const query = `
      UPDATE answer
      SET answer = $3
      WHERE question_id = $1 AND user_id = $2
      RETURNING *;
    `;
    const values = [question_id, user_id, answer];

    const { rows } = await pool.query(query, values);
    return rows[0];
  }

}

module.exports = Answer;
