const student = {
  name: "John",
  age: 25,
  city: "Dhaka",
  skill: "JavaScript",
  active: true,
};
for (let key in student) {
  console.log(key + " = " + student[key]);
  //console.log(student[key]);
}
