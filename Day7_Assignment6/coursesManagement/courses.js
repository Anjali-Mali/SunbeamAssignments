const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const db = mysql.createPool({
    port : process.env.DB_PORT,
    host : process.env.DB_HOST,
    user : process.env.DB_USER,
    password : process.env.DB_PASSWORD,
    database : process.env.DB_NAME,
    allowPublicKeyRetrieval : true
});

async function getAllCourses(){
    try {
        const [rows] = await db.execute("SELECT * FROM courses");
        console.log(rows)
        await db.end();
    }catch(err) {
        console.log(err);
    }
}
//getAllCourses();

// async function getCourseById(){
    
// }