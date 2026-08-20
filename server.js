const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Temporary memory array to hold students
let students = [
  {
    id: "1",
    name: "John Doe",
    usn: "1NT21CS001",
    age: 20,
    dob: "2004-05-15",
    course: "CSE",
    year: 3,
    hobbies: ["Reading", "Coding"]
  }
];

// 1. GET /students - Get all students or filter by USN/course
app.get('/students', (req, res) => {
  const { usn, course } = req.query;
  let result = students;

  if (usn) {
    result = result.filter(s => s.usn.toLowerCase() === usn.toLowerCase());
  }
  if (course) {
    result = result.filter(s => s.course.toLowerCase() === course.toLowerCase());
  }

  res.status(200).json(result);
});

// 2. GET /students/:id - Get one student by ID
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.status(200).json(student);
});

// 3. POST /students - Add a new student
app.post('/students', (req, res) => {
  const { name, usn, age, dob, course, year } = req.body;

  // Validation: ensure required fields are present
  if (!name || !usn || !age || !dob || !course || !year) {
    return res.status(400).json({ error: "All student fields are required" });
  }

  const newStudent = {
    id: Date.now().toString(),
    ...req.body
  };

  students.push(newStudent);
  res.status(201).json({ message: "Student added", student: newStudent });
});

// 4. PUT /students/:id - Update student details
app.put('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  students[index] = { ...students[index], ...req.body };
  res.status(200).json({ message: "Student updated", student: students[index] });
});

// 5. DELETE /students/:id - Remove a student
app.delete('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  const deleted = students.splice(index, 1);
  res.status(200).json({ message: "Student deleted", student: deleted[0] });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});