"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class GradeBook {
    studentName;
    scores;
    constructor(studentName, scores = []) {
        this.studentName = studentName;
        this.scores = scores;
    }
    addScore(score) {
        if (score < 0 || score > 100) {
            throw new Error("Score must be between 0 and 100.");
        }
        this.scores.push(score);
    }
    getAverage() {
        if (this.scores.length === 0) {
            return 0;
        }
        const total = this.scores.reduce((sum, score) => sum + score, 0);
        return total / this.scores.length;
    }
    getLetterGrade() {
        const average = this.getAverage();
        if (average >= 90)
            return "A";
        if (average >= 80)
            return "B";
        if (average >= 70)
            return "C";
        if (average >= 60)
            return "D";
        return "F";
    }
}
const myGradeBook = new GradeBook("Angela");
myGradeBook.addScore(98);
myGradeBook.addScore(86);
myGradeBook.addScore(99);
console.log(myGradeBook.getAverage());
console.log(myGradeBook.getLetterGrade());
// console.log(myGradeBook.scores);
// This would NOT compile because scores is private.
