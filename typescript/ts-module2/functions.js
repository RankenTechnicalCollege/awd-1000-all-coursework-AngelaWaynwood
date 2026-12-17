"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greetStudent(name, honorific) {
    const title = honorific ?? "Student";
    return `Hello, ${title} ${name}!`;
}
console.log(greetStudent("Smith", "Dr."));
console.log(greetStudent("Johnson"));
function totalCredits(...credits) {
    return credits.reduce((total, credit) => total + credit, 0);
}
console.log(totalCredits(10, 20, 15, 5));
function applyToScores(scores, fn) {
    return scores.map(fn);
}
const letterGrade = (score) => {
    if (score >= 90) {
        return "A";
    }
    else if (score >= 80) {
        return "B";
    }
    else {
        return "C";
    }
};
const scores = [95, 85, 72, 90, 88];
const grades = applyToScores(scores, letterGrade);
console.log(grades);
