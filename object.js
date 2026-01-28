const student = {
  name: "John",
  id: 2569,
  isPassed: true,
  subject: ["Math", "Physics", "Chemistry"],
  exam: {
    name: "Final",
    marks: 100,
  },
};
//dot notation value access
console.log(student.name);
console.log(student.exam.marks);

//bracket notation value access
console.log(student["subject"]);

//using variable value access
const idPh = student.id;
console.log(idPh);

//value change:
//dot notation
student.id = 3939;
console.log(student);

//bracket notation
student["isPassed"] = false;
console.log(student);

//value add
//dot notation
student.age = 29;
console.log(student);

//bracket notation
student["pen"] = "Black";
console.log(student);
console.log(student.pen);
