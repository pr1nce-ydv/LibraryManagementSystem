const express = require('express');
const router = express.Router();
const { connection, dbconnection } = require('../database/Mysqldb');
const verifyToken = require('../Middleware/Authentic.midl');
dbconnection(); 

router.post('/addstudent', verifyToken, (req, res) => {

     console.log(req.body);

    const { name, rollNo, semester, branch, contact, image } = req.body;
    console.log(req.body)
    connection.query('insert into studentinfo (Name ,RollNo, Semester, Branch,Contact, Image) values (?,?,?,?,?,?)',
        [name, rollNo, semester, branch, contact, image],
        (error, result) => {
            if (error) {
                if (error.code === "ER_DUP_ENTRY") {
                    return res.status(400).send({ message: "Student with this RollNo already exists", error: error });
                }
                res.status(500).send({ message: "Database error", error: error });
            } else {
                res.status(200).send({ data: result });
            }
        }
    )

})
router.get('/viewstudent', verifyToken, (req, res) => {

    connection.query('select * from studentinfo', (error, result) => {
        if (error) {
            res.status(500).send({ message: "Database error", error: error })
        } else {
            res.send(result)
        }
    })

})

router.get("/studentdetails/:rollNo", verifyToken, (req, res) => {
  const rollNo = req.params.rollNo;

  connection.query(
    "SELECT * FROM studentinfo WHERE RollNo = ?",
    [rollNo],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Database error" });
      }
      if (results.length > 0) {
        res.json(results[0]);
        console.log("Student details:", results[0]);
        
      } else {
        res.status(404).json({ message: "Student not found" });
      }
    }
  );
});

router.put('/updatestudent/:rollNo', verifyToken, (req, res) => {
  const RollNo = req.params.rollNo;
  const { name, semester, branch, contact, image } = req.body;

  connection.query(
    'UPDATE studentinfo SET Name = ?, Semester = ?, Branch = ?, Contact = ?, Image = ? WHERE RollNo = ?',
    [name, semester, branch, contact, image, RollNo],
    (error, result) => {
      if (error) {
        console.log(error);
        return res.status(500).send({ message: "Database error", error: error });
      }
      res.status(200).send({ message: "Student updated successfully", data: result });
    }
  );
});

router.delete('/deletestudent', verifyToken, (req, res) => {
  const { rollNo } = req.body;
  connection.query('DELETE FROM studentinfo WHERE RollNo = ?', [rollNo], (error, result) => {
    if (error) {
      console.log(error);
      return res.status(500).send({ message: "Database error", error: error });
    }
    res.status(200).send({ message: "Student deleted successfully", data: result });
  });
});


// Export the router
module.exports = router;
