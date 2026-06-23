// ===== Task 1 – Export a variable =====
// file: studentInfo.js
export const studentName = "Abijal Subedi";


// ===== Task 2 – Export a function =====
// file: greetings.js
export function greetStudent(name) {
  return `Hello, ${name}!`;
}


// ===== Task 3 – Import a function =====
// file: main.js
import { greetStudent } from "./greetings.js";
console.log(greetStudent("Abijal Subedi"));


// ===== Task 4 – Export default =====
// file: course.js
const course = "CSIT";
export default course;


// ===== Task 5 – Import default =====
// file: main.js
import course from "./course.js";
console.log(`Abijal is studying ${course}`);

// ===== Task 6 – Export multiple variables =====
// file: studentDetails.js
export const college = "Shikshyalaya College";
export const university = "Far Western University";
export const semester = 2;


// import them like this:
// file: main.js
import { college, university, semester } from "./studentDetails.js";
console.log(college, university, semester);


// ===== Task 7 – Rename module on import =====
// file: main.js
import { greetStudent as sayHi } from "./greetings.js";
console.log(sayHi("Abijal"));


// ===== Task 8 – Export class =====
// file: Student.js
export class Student {
  constructor(name) {
    this.name = name;
  }
  introduce() {
    return `I am ${this.name}, a CSIT student.`;
  }
}

// import:
// file: main.js
import { Student } from "./Student.js";
const abijal = new Student("Abijal Subedi");
console.log(abijal.introduce());


// ===== Task 9 – Export an object =====
// file: profile.js
export const profile = {
  name: "Abijal Subedi",
  course: "CSIT",
  semester: 2
};

// import:
// file: main.js
import { profile } from "./profile.js";
console.log(profile);


// ===== Task 10 – Import everything using * =====
// file: main.js
import * as studentModule from "./studentDetails.js";
console.log(studentModule.college);
console.log(studentModule.university);
console.log(studentModule.semester);