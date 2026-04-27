const express = require('express');
const { Pool } = require('pg');

const app = express();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  port: process.env.DB_PORT
});

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.send('Banco conectado! ' + result.rows[0].now);
  } catch (err) {
    res.send('Erro: ' + err.message);
  }
});

app.listen(8080, () => {
  console.log('Servidor rodando na porta 8080');
});