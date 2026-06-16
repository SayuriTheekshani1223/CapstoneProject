const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "schooldb"
});

connection.connect((err) => {
    if(err){
        console.log("Database Connection Failed");
    } else {
        console.log("Database Connected");
    }
});

// Read Teachers Function
function readTeachers() {

    return new Promise((resolve, reject) => {

        connection.query(
            "SELECT * FROM teachers",
            (err, results) => {

                if(err){
                    reject(err);
                } else {
                    resolve(results);
                }

            }
        );

    });

}

module.exports = {
    connection,
    readTeachers
};