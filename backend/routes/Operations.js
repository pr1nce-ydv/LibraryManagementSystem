const express = require('express');
const router  = express.Router();
const {connection,dbconnection} = require('../database/Mysqldb');
const verifyToken = require('../Middleware/Authentic.midl');
dbconnection();

router.post('/BookIssue', verifyToken, (req, res) => {
  console.log(req.body);

  const { rollNo, studentName, semester, branch, bookId, bookTitle, author, returnDate } = req.body;
   
  const IssueDate = new Date();
  const CheckQuery = "SELECT Quantity FROM booklist WHERE BookId = ?";

  connection.query(CheckQuery, [bookId], (error, results) => {
    if (error) {
      console.log(error);
      return res.status(500).json({ message: "Database error", error });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    const availableQuantity = results[0].Quantity;
    if (availableQuantity === 0) {
      return res.status(400).json({ message: "Book is not available" });
    }

    // Book available hai → ab issue record insert karo
    const insertQuery = `
      INSERT INTO bookissue 
      (RollNo, StudentName, Semester, Branch, BookId, BookTitle, AuthorName, IssueDate, ReturnDate) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    connection.query(
      insertQuery,
      [rollNo, studentName, semester, branch, bookId, bookTitle, author, IssueDate, returnDate],
      (error, result) => {
        if (error) {
          console.log(error);
          return res.status(500).json({ message: "Database error", error });
        }

        // Insert ho gaya, ab quantity update karo
        const updateQuery = "UPDATE booklist SET Quantity = Quantity - 1 WHERE BookId = ?";
        connection.query(updateQuery, [bookId], (error, results) => {
          if (error) {
            console.log(error);
            return res.status(500).json({ message: "Error updating quantity", error });
          }

          // Sab successful → ab ek hi response bhejo
          return res.json({ message: "Book Issued Successfully" });
        });
      }
    );
  });
});



  // ========================================================================================





router.get('/BookReturn', verifyToken,  (req, res) => {
  const { rollNo, bookId } = req.query;

  // Step 1: Fetch the book issue details
  const fetchIssueDetailsQuery = `
    SELECT * FROM bookissue 
    WHERE RollNo = ? AND BookId = ? AND Status = 'Issued'
  `;

  connection.query(fetchIssueDetailsQuery, [rollNo, bookId], (error, results) => {
    if (error) {
      console.log(error);
      return res.status(500).json({ message: "Database error", error });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "No record found" });
    }

    const issueDetails = results[0];
    
    // Step 2: Calculate fine
    const currentDate = new Date();
    const expectedReturnDate = new Date(issueDetails.ReturnDate);
    let fine = 0;

    if (currentDate > expectedReturnDate) {
      const daysLate = Math.floor((currentDate - expectedReturnDate) / (1000 * 60 * 60 * 24));
      fine = daysLate * 10; // ₹10 per day fine
    }

    // Send only the details for display
    return res.json({
      message: "Book return details fetched successfully",
      data: {
        ...issueDetails,
        fine
      }
    });
  });
});

// Add a new PUT route for actually returning the book
router.put('/BookReturn', verifyToken, (req, res) => {
  const { rollNo, bookId } = req.body;
  
  // First check if book is issued
  const checkQuery = `
    SELECT * FROM bookissue 
    WHERE RollNo = ? AND BookId = ? AND Status = 'Issued'
  `;

  connection.query(checkQuery, [rollNo, bookId], (error, results) => {
    if (error) {
      console.log(error);
      return res.status(500).json({ message: "Database error", error });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "No active issue found for this book" });
    }

    const issueDetails = results[0];
    const currentDate = new Date();
    const expectedReturnDate = new Date(issueDetails.ReturnDate);
    let fine = 0;

    if (currentDate > expectedReturnDate) {
      const daysLate = Math.floor((currentDate - expectedReturnDate) / (1000 * 60 * 60 * 24));
      fine = daysLate * 10;
    }

    // Update book issue status
    const updateIssueQuery = `
      UPDATE bookissue 
      SET Status = 'Returned', ReturnDate = ?, Fine = ? 
      WHERE id = ?
    `;

    connection.query(updateIssueQuery, [currentDate, fine, issueDetails.id], (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Error updating return status", err });
      }

      // Update book quantity
      const updateBookQuery = "UPDATE booklist SET Quantity = Quantity + 1 WHERE BookId = ?";
      connection.query(updateBookQuery, [bookId], (err2) => {
        if (err2) {
          console.log(err2);
          return res.status(500).json({ message: "Error updating book quantity", err2 });
        }

        return res.json({
          message: "Book returned successfully",
          fine: fine
        });
      });
    });
  });
});





// =============================================================================================




router.get('/BookHistory', verifyToken, (req, res) => {

  const fetchHistoryQuery = "SELECT * FROM bookissue ORDER BY IssueDate DESC";

  connection.query(fetchHistoryQuery,(error,result)=>{
    if (error){
      console.log(error);
      return res.status(500).json({ message: "Database error", error });
    }

    return res.json({
      message: "Book issue history fetched successfully",
      data: result
    });
  });
});





module.exports = router;