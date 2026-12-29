const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Sachin" },
    { id: 2, name: "Rahul" }
];

// GET
app.get('/students', (req, res) => {
    res.json(students);
});

// POST
app.post('/students', (req, res) => {
    students.push(req.body);
    res.send("Student Added");
});

// PUT
app.put('/students/:id', (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) {
        return res.status(404).send("Student Not Found");
    }

    student.name = req.body.name;
    res.send("Student Updated");
});

// DELETE
app.delete('/students/:id', (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.send("Student Deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});