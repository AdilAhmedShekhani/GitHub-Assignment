console.log("Hello Students");

const mySet = new Set();
mySet.add(1);
mySet.add(2);
mySet.add(2);
console.log(mySet);

const users = new Set();
users.add("Ali");
users.add("Ahmed");
users.add("Ali");
console.log(users.size);
console.log(users.has("Ahmed"));
users.delete("Ali");
console.log(users);

const emails = ["a@gmail.com", "b@gmail.com", "a@gmail.com"];
const uniqueEmails = new Set(emails);
console.log(uniqueEmails);

const myMap = new Map();
myMap.set("name", "Ahmed");
myMap.set("age", 22);
console.log(myMap);

const student = new Map();
student.set("name", "Ahmed");
student.set("course", "MERN");
student.set("age", 22);
console.log(student.get("course"));
console.log(student.has("age"));
student.delete("age");
console.log(student.size);

const users1 = new Map();
users1.set(1, { name: "Ali", role: "Admin" });
users1.set(2, { name: "Ahmed", role: "User" });
console.log(users1.get(1).name);
