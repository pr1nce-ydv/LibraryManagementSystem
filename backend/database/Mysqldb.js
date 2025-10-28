const mysql = require('mysql2');

// ✅ Use createPool instead of createConnection
const connection = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "library",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// ✅ Optional (for initial testing)
const dbconnection = () => {
    connection.getConnection((error, conn) => {
        if (error) {
            console.log("❌ Error in the Connection:", error);
        } else {
            console.log("✅ Database connected");
            conn.release(); // release the test connection
        }
    });
};

module.exports = {
    connection,
    dbconnection
};
