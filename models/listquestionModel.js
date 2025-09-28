const pool = require('../config/db');

class ListQuestion {

  static async entryExists(list_id, question_id) {
    const query = `
      SELECT 1
      FROM list_question
      WHERE list_id = $1 AND question_id = $2;
    `;
    const { rows } = await pool.query(query, [list_id, question_id]);
    return rows.length > 0;
  }

  static async addQuestion(list_id, question_id) {
    const query = `
      INSERT INTO list_question (list_id, question_id)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const values = [list_id, question_id];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }


  static async getQuestionsByList(list_id) {
    const query = `
      SELECT q.*
      FROM question q
      INNER JOIN list_question lq ON q.id = lq.question_id
      WHERE lq.list_id = $1
      ORDER BY q.id ASC;
    `;
    const { rows } = await pool.query(query, [list_id]);
    return rows;
  }
}

module.exports = ListQuestion;
