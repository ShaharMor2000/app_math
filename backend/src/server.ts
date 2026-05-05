import { app } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

connectDatabase()
  .then(() => {
    app.listen(env.PORT, () => {
      console.log(`MathCoach API running on http://localhost:${env.PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start API', error);
    process.exit(1);
  });
