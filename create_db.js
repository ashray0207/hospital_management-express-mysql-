const mysql = require('mysql2');

var connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'info@123',
});

connection.connect((err) => {
    connection.query('CREATE DATABASE IF NOT EXISTS hospital_management', (err, result) => {
        if (err) throw err;
        console.log('Database created');
    });
});     

module.exports = connection;