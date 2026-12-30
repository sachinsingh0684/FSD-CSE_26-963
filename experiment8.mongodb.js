// Experiment 8: MongoDB CRUD Operations

// Select database
use('studentDB');

// Insert 5 students
db.students.insertMany([
    { name: "Sachin", age: 20, course: "CSE" },
    { name: "Rahul", age: 22, course: "IT" },
    { name: "Amit", age: 19, course: "CSE" },
    { name: "Priya", age: 21, course: "ECE" },
    { name: "Neha", age: 23, course: "IT" }
]);




// Find students older than 20
db.students.find({ age: { $gt: 20 } }).toArray();

// Update student's age using $set
db.students.updateOne(
    { name: "Sachin" },
    { $set: { age: 21 } }
);

// Delete one student
db.students.deleteOne({ name: "Amit" });

// Display all students
db.students.find().toArray();