const { createConnection } = require('mysql2');

const connection = createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "library"
});

const dbconnection = () => {
    connection.connect((error) => {
        if (error) {
            console.log(error, "Error in the Connection");
        } else {
            console.log("database connected");
        }
    });
    return connection;
}

// Export both the connection and the connection function
module.exports = {
    connection,
    dbconnection
};
