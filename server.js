const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config(); // Load environment variables from .env

const app = express();
const port = process.env.PORT || 3062;

app.use(cors());

// MySQL connection using environment variables
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

connection.connect(err => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL');
});

// Log every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

const validTables = [
  'locations',
  'climatedata',
  'weatherstations',
  'emissiondata',
  'sealeveldata',
  'climateevent',
  'populationdata',
  'temperatureanomalies'
];

// Create routes for each table
validTables.forEach(table => {
  app.get(`/${table}`, (req, res) => {
    const locationId = req.query.id;
    let query = `SELECT * FROM ${table}`;
    const queryParams = [];

    if (locationId) {
      query += ` WHERE LocationID = ?`;
      queryParams.push(locationId);
    }

    connection.query(query, queryParams, (err, results) => {
      if (err) {
        console.error(`Error fetching data from ${table}:`, err);
        return res.status(500).send('Error fetching data.');
      }
      res.json(results);
    });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
