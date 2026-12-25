const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const db = require('./db');

const app = express();
app.use(express.json());

app.get("/users", async (req, res) => {
    const sql = "SELECT * FROM users"
    const [rows] = await db.execute(sql)
    res.json(rows)
});

app.get("/users/:user_id", async (req, res) => {
    const sql = "SELECT * FROM users WHERE user_id = ?";
    const[rows] = await db.execute(sql, [req.params.user_id])
    if(rows[0]){
        res.json(rows);
    }else{
        res.json("Book not found");
    }
});

app.post("/users", async (req, res) => {
    const sql = "INSERT INTO users VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    const {user_id, name, email, password, phone, designation, role, status} = req.body;
    const [result] = await db.execute(sql, [user_id, name, email, password, phone, designation, role, status])
    if(result.affectedRows === 1)
        res.json("user added")
    else
        res.json("user not added")
})

app.put("/users/:userid", async (req, res) => {
    const sql = "UPDATE users SET name=?, email=?, password=?, phone=?, designation=?, role=?, status=? WHERE user_id=?"
    const {name, email, password, phone, designation, role, status, user_id} = req.body
    const [result] = await db.execute(sql, [name, email, password, phone, designation, role, status, req.params.userid]);
    if(result.affectedRows === 1)
        res.json("User Updated")
    else
        res.json("User Not Updated")
})

app.patch("/users/:userid/changeStatus/:newStatus", async (req, res) => {
    const sql = "UPDATE users SET status=? WHERE user_id=?"
    const [result] = await db.execute(sql, [req.params.newStatus, req.params.userid])
    if(result.affectedRows === 1)
        res.json("User Status Updated")
    else
        res.json("User Status Not Updated")
})

app.listen(process.env.PORT, (err) => {
    console.log(`Server is running at http://localhost:${process.env.PORT}`)
});