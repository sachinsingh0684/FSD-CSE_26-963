let student_arr = [
    { name: "Sachin", age: 20 },
    { name: "Ayush", age: 21 },
    { name: "rishabh", age: 22 },
    { name: "Saurabh", age: 23 }
];

let studentt = {
    name: "Anuj",
    marks: [20, 30, 40],
};

function displaystudents(data) {
    for (let student of data) {
        console.log(student.name, student.age);
    }
}

function calculateresult(student) {
    let total = 0;

    for (let mark of student.marks) {
        total += mark;
    }
    return total;
}

displaystudents(student_arr);
let result = calculateresult(studentt);
console.log(result); 
