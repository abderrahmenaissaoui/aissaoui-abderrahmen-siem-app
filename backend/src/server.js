<<<<<<< HEAD
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SIEM API listening on http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/swagger`);
=======
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '..', '.env') });

const app = require('./app');

const port = Number(process.env.PORT) || 5000;

app.listen(port, () => {
  console.log(`Mini SIEM backend listening on http://localhost:${port}`);
  console.log(`Swagger UI available at http://localhost:${port}/swagger`);
>>>>>>> us6
});
