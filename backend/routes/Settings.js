const express = require('express');
const router = express.Router();
const { connection, dbconnection } = require('../database/Mysqldb');
dbconnection(); 

router.get('/', (req, res) => {  
    const query = 'SELECT * FROM settings';
    connection.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching settings:', err);
            return res.status(500).json({ error: 'Internal server error' });
        }
        res.json(results);
    });
});


module.exports = router;    