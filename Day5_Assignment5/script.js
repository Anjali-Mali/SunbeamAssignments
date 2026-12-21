const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
];

// 1. Display all student records.
for (const student of students) {
    console.log(
        `ID: ${student.id}, 
        Name: ${student.name}, 
        Email: ${student.email}, 
        Course: ${student.course}, 
        Marks: ${student.marks}, 
        City: ${student.city}, 
        Active: ${student.isActive}`
    );
}

// or 

console.log(students)

// 2. Display only the name, email and course of each student using the map() method.
const stdDetails = students.map((s) => ({
    Name : s.name,
    Email : s.email,
    Course : s.course
}));
console.log(stdDetails)


// 3. Display all students enrolled in the MERN Stack course using the filter() method.
const courseMERN = students.filter((s) => s.course === "Python").forEach((s) => console.log(s));

// 4. Display all students who have scored more than 75 marks using the filter() method.
const score = students.filter((s) => s.marks >= 75).forEach((s) => console.log(s));

//5. Find the student whose ID is 3 using the find() method.
const findId = students.find((s) => s.id===3);
console.log(findId);

// 6. Sort students by their marks in descending order using the sort() method.
const descMarks = students.sort((a, b) => b.marks - a.marks).forEach((s) => console.log(s));

// 7. Display the names of all students in uppercase using the map() method.
const uppercase = students.map((s) => s.name.toUpperCase()).forEach((s) => console.log(s))
