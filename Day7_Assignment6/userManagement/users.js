const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const db = mysql.createPool({
            host : process.env.DB_HOST,
            port : process.env.DB_PORT,
            user : process.env.DB_USER,
            password : process.env.DB_PASSWORD,
            database : process.env.DB_NAME
        });

async function getAllUsers(){
    try {
        const [rows] = await db.execute("SELECT * FROM users");
        //console.log(rows);
        rows.forEach((r) => console.log(r));
        db.end();

    } catch(err) {
        console.log(err);
    }
}

async function getUserById(id){
    try{
        const query = "SELECT * FROM users WHERE user_id = ?";
        const [rows] = await db.execute(query, [id]);
        console.log(rows);
    }catch(err){
        console.log(err);
    }
}

async function getUserByEmail(email) {
    try {
        const query = "SELECT * FROM users WHERE email = ?";
        const [rows] = await db.execute(query, [email]);
        console.log(rows);
    }catch(err){
        console.log(err);
    }
}


async function createUser(name, email, password, phone, designation, role, status) {
    try {
        const query = "INSERT INTO users(name, email, password, phone, designation, role, status) VALUES(?, ?, ?, ?, ?, ?, ?)";
        const [rows] = await db.execute(query, [name, email, password, phone, designation, role, status]);
        console.log(rows.insertId);
    }catch(err){
        console.log(err);
    }
}



async function updateUser(userId, name, phone, designation) {
    try {
        const query = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?";
        const [row] = await db.execute(query, [name, phone, designation, userId]);
        console.log("Affected rows : ", row.affectedRows);
    }catch (err) {
        console.log(err);
    }
}

async function updateUserStatus(userId, status) {
     try {
        const query = "UPDATE users SET status = ? WHERE user_id = ?";
        const [row] = await db.execute(query, [status, userId]);
        return row.affectedRows;
    }catch (err) {
        console.log(err);
    }
}

async function deleteUser(userId){
    try {
        const query = "DELETE FROM users WHERE user_id = ?";
        const [row] = await db.execute(query, [userId]);
        console.log("Rows Affected : ", row.affectedRows);
    }catch (err) {
        console.log(err);
    }
}

// const readline = require('readline');

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });


// console.log("1. getAllUsers");
// console.log("2. getUserById");
// console.log("3. getUserByEmail");
// console.log("4. createUser");
// console.log("5. updateUser");
// console.log("6. updateUserStatus");
// console.log("7. deleteUsers");


// rl.question("Enter your choice : ", function(choice){
//     switch(Number(choice)) {
//         case 1:
//             getAllUsers();
//             break;

//         case 2:
//             getUserById(2);
//             break;

//         case 3:
//             getUserByEmail('rahul@gmail.com');
//             break;
        
//         case 4:
//             createUser('Vrushali', 'vrushali@gmail.com', '123', "1234567890", 'Chairman', 'Admin', 'Active');
//             break;
        
//         case 5:
//             updateUser(1, "Anjali Mali", "0987654321", "senior faculty");
//             break;
        
//         case 6:
//             pdateUserStatus(1, "Inactive");
//             break;

//         case 7:
//             deleteUser(1);
//             break;

//         default:
//             console.log("Enter valid choice..");
//     }

// });


async function getAllCourses(){
    try {
        const [rows] = await db.execute("SELECT * FROM courses");
        rows.forEach((r) => console.log(r));
        db.end();

    } catch(err) {
        console.log(err);
    }
}

getAllCourses();



