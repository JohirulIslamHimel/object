const student = {
  name: "John",
  age: 25,
  city: "Dhaka",
  skill: "JavaScript",
  active: true,
};
const keys = Object.keys(student);
//console.log(keys);
for (const key of keys) {
  //console.log(key, ":", student[key]);
  console.log(key + " : " + student[key]);
}
