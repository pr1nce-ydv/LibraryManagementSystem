const express = require('express');
const router = express.Router();
const { connection, dbconnection } = require('../database/Mysqldb');
const verifyToken = require('../Middleware/Authentic.midl');
dbconnection();

router.post('/addbook', verifyToken, (req, res) => {
    console.log(req.body);
    const { image, title, author, genre, description , quantity , bookId } = req.body;
    connection.query('insert into booklist (Image, Title, Author, Genre, Description, Quantity, BookId) values (?,?,?,?,?,?,?)',
        [image, title, author, genre, description, quantity , bookId],
        (error, result) => {
            if (error.code === "ER_DUP_ENTRY") {
                return res.status(400).send({ message: "Book with this ID already exists", error: error });
            }
            res.status(200).send({ data: result })
        }
    )
})




router.get('/viewbooks', verifyToken, (req, res) => {
    connection.query('select * from booklist', (error, result) => {
        if (error) {
            res.status(500).send({ message: "Database error", error: error })
        } else {
            res.send(result)
        }
    })
})



router.delete('/Deletebook/:BookId', verifyToken, (req, res) => {
    const bookId = req.params.BookId;
    console.log("Trying to delete book with ID:", bookId);
    connection.query('DELETE FROM booklist WHERE BookId = ?', [bookId], (error, result) => {
        if (error) {
            console.error("Database error:", error);
            return res.status(500).json({ success: false, message: "Database error", error });
        }
        return res.json({ success: true, deletedId: bookId, message: "Book deleted successfully" });
    });
});





router.get('/:BookId', verifyToken, (req, res) => {
  const bookId = req.params.BookId;
  const sql = "SELECT * FROM booklist WHERE BookId = ?";
  connection.query(sql, [bookId], (err, result) => {
    if (err) {
      console.error("DB ERR", err);
      return res.status(500).json({ success: false, message: "Database error" });
    }
    if (result.length === 0) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }
    res.json(result[0]); // return single book
  });
});
router.put('/updatebook/:BookId', verifyToken, (req, res) => {
    const bookId = req.params.BookId;
    const { image, title, author, genre, quantity, description } = req.body;

    console.log("BookId from params:", bookId);
    console.log("Request Body:", req.body);

    const sql = `UPDATE booklist 
                 SET Image = ?, Title = ?, Author = ?, Genre = ?, Quantity = ?, Description = ? 
                 WHERE BookId = ?`;

    connection.query(sql, [image, title, author, genre, quantity, description, bookId], (err, result) => {
        if (err) {
            console.log("DB Error:", err);
            return res.status(500).json({ success: false });
        }
        console.log("Update Result:", result);
        res.json({ 
            success: result.affectedRows > 0, 
            updatedBook: req.body, 
            rowsAffected: result.affectedRows 
        });
    });
});

// ==================  For IssueBook ============================

router.get('/:BookId', verifyToken, (req,res)=>{
    const BookId = req.params.BookId;

    connection.query('select * from booklist where BookId = ?',[BookId],(err,result)=>{
      if(err){
        return res.status(500).json({message: "Database error", error: err})
      }
      if(result.length > 0){
        res.json(result[0])
      }
      else{
        res.status(404).json({message:"BOOK NOT FOUND"})
      }
    })
})

module.exports = router;