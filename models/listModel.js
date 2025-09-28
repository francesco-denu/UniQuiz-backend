const pool = require('../config/db');

class List {

  static async existsById(id) {
    const query = `SELECT id FROM list WHERE id = $1`;
    const { rows } = await pool.query(query, [id]);
    return rows.length > 0;
  }

  static async create({ name, user_id }) {
    const query = `
      INSERT INTO list (name, user_id)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const values = [name, user_id];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  static async getByUser(user_id) {
    const query = `
      SELECT * FROM list
      WHERE user_id = $1
      ORDER BY id DESC;
    `;
    const { rows } = await pool.query(query, [user_id]);
    return rows;
  }
    
  static async deleteById(id) {
    const query = `
      DELETE FROM list
      WHERE id = $1
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [id]);
    return rows[0]; // Returns the deleted row if it existed
  }
}

module.exports = List;
