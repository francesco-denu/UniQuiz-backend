const pool = require('../config/db');

class Degree {
    
    static async existsByName(name) {
        const query = 'SELECT id FROM degree WHERE name = $1';
        const values = [name];
        const { rows } = await pool.query(query, values);
        return rows.length > 0; 
    }

    static async existsById(id) {
        const query = `SELECT id FROM degree WHERE id = $1`;
        const values = [id];
        const { rows } = await pool.query(query, values);
        return rows.length > 0;
    }

    static async getAll() {
        const query = 'SELECT * FROM degree ORDER BY id ASC';
        const { rows } = await pool.query(query);
        return rows;
    }  
    
    static async create(name, description) {
        const query = `INSERT INTO degree (name, description) VALUES ($1, $2) RETURNING *;`;
        const values = [name, description];
        const { rows } = await pool.query(query, values);
    return rows[0]; 
  }
}

module.exports = Degree;
