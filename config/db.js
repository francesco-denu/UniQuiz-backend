// Creating connection with database

const { Pool } = require('pg');

// NOTE: this could be done with env variables
const pool = new Pool({
  user: 'postgres',       
  host: 'localhost',     
  database: 'uniquiz',   
  password: 'altasicurezza', 
  port: 5432,             
});

module.exports = pool;

