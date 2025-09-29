require('dotenv').config();
const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRoutes = require('./routes/Authentication');

// Configure cors first
app.use(cors());

console.log("JWT_SECRET VALUE======:", process.env.JWT_SECRET);

// Configure body-parser and express json limits
app.use(bodyParser.json({limit: '50mb'}));
app.use(bodyParser.urlencoded({
    limit: '50mb',
    extended: true
    
}));
app.use(express.json({limit: '50mb'}));

const mysql = require('mysql2');
const { connection, dbconnection } = require('./database/Mysqldb');
const port = 3000;

// Routes
app.use('/students', require('./routes/Students'));
app.use('/Books', require('./routes/Books'));
app.use('/operations', require('./routes/Operations'));
app.use('/settings', require('./routes/Settings'));
app.use('/authentication', AuthRoutes );
app.use('/dashboard', require('./routes/Dashboard'));

app.listen(port, () => {
    console.log("http://localhost:3000");
});