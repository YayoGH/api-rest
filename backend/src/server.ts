import { app } from './app.js';
import { pool } from './db/pool.js';
import { env } from './config/env.js';

async function startServer() {
  try {
    await pool.query('select 1');
    app.listen(env.PORT, () => {
      console.log(`API lista en http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el backend', error);
    process.exit(1);
  }
}

void startServer();
