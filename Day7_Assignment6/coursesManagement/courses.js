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

async function getCourseById(id){
    try {
        const query = "SELECT * FROM courses WHERE course_id = ?";
        const [rows] = await db.execute(query, [id]);
        console.log(rows);
    }catch (err){
        console.log(err);
    }
}
//getCourseById(1);

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours){
    try {
        const query = "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES(?, ?, ?, ?, ?)"
        const [rows] = await db.execute(query, [courseName, description, startDate, endDate, totalPlannedHours]);
        console.log(rows.insertId);
        await db.end();
    }catch (err) {
        console.log(err);
    }
}
//createCourse('Machine Learning', 'prediction, forcasting and time series analysis', '2026-01-05', '2026-04-30', 180.0, 'Active');


async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours){
        try {
            const query = "UPDATE courses SET course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=? WHERE course_id = ?";
            const [row] = await db.execute(query,[courseName, description, startDate, endDate, totalPlannedHours, courseId]);
            console.log(row.affectedRows);
            db.end();
        }catch (err){
            console.log(err);
        }
}
//updateCourse(2, 'Data Science', 'Introduction to data science and machine learning', '2026-03-01', '2026-07-30', 200.00, 'Inactive');

async function updateCourseStatus(courseId, status){
    try {
        const query = "UPDATE courses SET status = ? WHERE course_id = ?";
        const [row] = await db.execute(query,[status, courseId]);
        console.log(row.affectedRows);
        db.end();
    }catch (err){
        console.log(err);
    }
}
//updateCourseStatus(3, 'Completed');

async function deleteCourse(courseId) {
    try {
        const query = "DELETE FROM courses WHERE course_id = ?";
        const [row] = await db.execute(query,[courseId]);
        console.log(row.affectedRows);
        db.end();
    }catch (err){
        console.log(err);
    }
}
//deleteCourse(1);

async function getCoursesByStatus(status) {
    try {
        const query = "SELECT * FROM courses WHERE status = ?";
        const [rows] = await db.execute(query,[status]);
        console.log(rows);
        db.end();
    }catch (err){
        console.log(err);
    }
}
//getCoursesByStatus('Completed');
