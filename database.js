require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: 'gincana_solidaria', // Nome diferente!
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

async function criarTabelas() {
    try {
        await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (

      );
    `);
        console.log("Tabelas 'usuarios' criadas com sucesso!");
    } catch (err) {
        console.error("Erro ao criar tabelas:", err);
    }
}
