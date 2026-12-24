const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const db = mysql.createPool({
    port : process.env.DB_PORT,
    host : process.env.DB_HOST,
    user : process.env.DB_USER,
    password : process.env.DB_PASSWORD,
    database : process.env.DB_NAME
});

async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules");
        console.log(rows);
    }catch(err) {
        console.log(err);
    }
}
//getAllModules();

async function getModuleById(moduleId){
    try {
        const query = "SELECT * FROM modules WHERE module_id = ?";
        const [rows] = await db.execute(query, [moduleId]);
        console.log(rows);
    }catch (err){
        console.log(err);
    }
}
//getModuleById(1);

async function getModulesByCourse(courseId){
    try {
        const query = "SELECT * FROM modules WHERE course_id = ?";
        const [rows] = await db.execute(query, [courseId]);
        console.log(rows);
    }catch (err){
        console.log(err);
    }
}
//getModulesByCourse(2);

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const query = "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)";
        const [result] = await db.execute(query, [courseId, moduleName, description, plannedHours]);
        console.log(result.insertId);
    } catch (err) {
        console.log(err);
    }
}
//createModule(2, 'Database Design', 'Designing relational databases', 20)

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const query = "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?";
        const [result] = await db.execute(query, [moduleName, description, plannedHours, moduleId]);
        console.log(result.affectedRows);
    } catch (err) {
        console.log(err);
    }
}
//updateModule(1, 'Advanced Database Design', 'Advanced relational database design', 25)

async function updateModuleStatus(moduleId, status) {
    try {
        const query = "UPDATE modules SET status = ? WHERE module_id = ?";
        const [result] = await db.execute(query, [status, moduleId]);
        console.log(result.affectedRows);
    } catch (err) {
        console.log(err);
    }
}
//updateModuleStatus(1, 'Active');

async function deleteModule(moduleId) {
    try {
        const query = "DELETE FROM modules WHERE module_id = ?";
        const [result] = await db.execute(query, [moduleId]);
        console.log(result.affectedRows);
    } catch (err) {
        console.log(err);
    }
}
//deleteModule(1);


