"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let studentName = "Sue";
let studentAge = 21;
let isFullTime = true;
let courseGrades = [95, 85, 66, 79];
let studentCoordinates = [6, 12];
function averageGrade(courseGrades) {
    let total = 0;
    for (let grade of courseGrades) {
        total += grade;
    }
    return total / courseGrades.length;
}
console.log(averageGrade(courseGrades));
let price = 19.99;
price = 19.99;
function double(n) {
    return n * 2;
}
let scores = [10, 20, 30];
let userInfo = ["Sam", 22];
let maybeName = "";
//# sourceMappingURL=basics.js.map