const pool = require('../config/db');

class Question {

  static async existsById(id) {
    const query = `SELECT id FROM QUESTION WHERE id = $1`;
    const { rows } = await pool.query(query, [id]);
    return rows.length > 0;
  }

  static async getByCourseId(course_id) {
    const query = `SELECT * FROM QUESTION WHERE course_id = $1 ORDER BY id`;
    const { rows } = await pool.query(query, [course_id]);
    return rows;
  }

  static async getRandomByCourseId(courseId) {
    const query = `
      SELECT * FROM question
      WHERE course_id = $1
      ORDER BY RANDOM()
      LIMIT 1
    `;
    const { rows } = await pool.query(query, [courseId]);
    return rows[0]; // just one random question
  }
  
  static async addQuestion({ text, a, b, c, d, answer, course_id, user_id }) {
    const query = `
      INSERT INTO QUESTION (text, a, b, c, d, answer, course_id, user_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;
    const values = [text, a, b, c, d, answer, course_id, user_id];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  /**
   * Get all questions that the user answered incorrectly for a specific course.
   */
  static async getIncorrectQuestionsByUserAndCourse(user_id, course_id) {
    const query = `
      SELECT q.*
      FROM question q
      INNER JOIN answer a ON a.question_id = q.id
      WHERE a.user_id = $1
        AND q.course_id = $2
        AND a.answer <> q.answer
      ORDER BY q.id ASC;
    `;
    const values = [user_id, course_id];

    const { rows } = await pool.query(query, values);
    return rows;
  }
  
  static async getUnansweredQuestionsByUserAndCourse(user_id, course_id) {
  const query = `
    SELECT q.*
    FROM question q
    LEFT JOIN answer a
      ON a.question_id = q.id
      AND a.user_id = $1
    WHERE q.course_id = $2
      AND a.user_id IS NULL
    ORDER BY q.id ASC;
  `;
  const values = [user_id, course_id];

  const { rows } = await pool.query(query, values);
  return rows;
}

}

module.exports = Question;
