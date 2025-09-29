const express = require('express');
const router = express.Router();
const { connection, dbconnection } = require('../database/Mysqldb');
const verifyToken = require('../Middleware/Authentic.midl');
const util = require('util');

dbconnection();

// mysql queries ko promise banane ke liye
const query = util.promisify(connection.query).bind(connection);

router.get('/stats', verifyToken, async (req, res) => {
  try {
    const [
      totalTitle,
      totalBooks,
      totalStudents,
      issuedBooks,
      returnedBooks,
      totalIssuedStudents,
      totalFineCollected
    ] = await Promise.all([
      query('SELECT COUNT(DISTINCT Title) AS totalTitle FROM booklist'),
      query('SELECT SUM(Quantity) AS totalBooks FROM booklist'),
      query('SELECT COUNT(*) AS totalStudents FROM studentinfo'),
      query('SELECT COUNT(*) AS issuedBooks FROM bookissue'),
      query('SELECT COUNT(*) AS returnedBooks FROM bookissue WHERE Status="Returned"'),
      query('SELECT COUNT(DISTINCT RollNo) AS totalIssuedStudents FROM bookissue'),
      query('SELECT SUM(Fine) AS totalFineCollected FROM bookissue WHERE Fine IS NOT NULL')
    ]);

    res.json({
      totalIssuedStudents: totalIssuedStudents[0].totalIssuedStudents,
      totalFineCollected: totalFineCollected[0].totalFineCollected,
      totalTitle: totalTitle[0].totalTitle,
      totalBooks: totalBooks[0].totalBooks,
      totalStudents: totalStudents[0].totalStudents,
      issuedBooks: issuedBooks[0].issuedBooks,
      returnedBooks: returnedBooks[0].returnedBooks

    });

  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
