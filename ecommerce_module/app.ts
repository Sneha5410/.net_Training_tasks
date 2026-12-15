import { User } from "./src/decorator/Login.js";
let u1=new User()
u1.login()
let student:any={};
Object.defineProperty (student, "name", { value: "Reddy", enumerable: false })

Object.defineProperty (student, "role", { value: "developer", enumerable: false })
console.log(Object.keys(student));
console.log();
delete student.name;