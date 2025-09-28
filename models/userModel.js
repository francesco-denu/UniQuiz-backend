const pool = require('../config/db');

class User {

  static async existsByEmail(email) {
    const values = [email];
    const query = 'SELECT id FROM "user" WHERE email = $1';
    const { rows } = await pool.query(query, values);
    return rows.length > 0;
  }

  static async existsByUsername(username) {
    const values = [username];
    const query = 'SELECT id FROM "user" WHERE username = $1';
    const { rows } = await pool.query(query, values);
    return rows.length > 0;
  }

  static async existsById(id) {
    const values = [id];
    const query = 'SELECT id FROM "user" WHERE id = $1';
    const { rows } = await pool.query(query, values);
    return rows.length > 0;
  }

  static async create({ name, surname, username, email, password, role = 0 }) {
    const values = [name, surname, username, email, password, role];
    const query = `
      INSERT INTO "user" (name, surname, username, email, password, role)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

static async getByEmail(email) {
    const query = 'SELECT * FROM "user" WHERE email = $1';
    const values = [email];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }
}

module.exports = User;
