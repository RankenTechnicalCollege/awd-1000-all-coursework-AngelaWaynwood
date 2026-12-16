let studentName: string = "Sue";
let studentAge: number = 21;
let isFullTime: boolean = true;
let courseGrades: number[] = [95, 85, 66, 79];
let studentCoordinates: [number, number] = [6, 12];

function averageGrade(courseGrades: number[]): number {
  let total: number = 0;

  for(let grade of courseGrades) {
      total += grade;
  }

  return total / courseGrades.length;
}

console.log(averageGrade(courseGrades));

let price = 19.99;
price = 19.99;
 
function double(n: number) {
  return n * 2;
}
 
let scores: number[] = [10, 20, 30];
 
let userInfo: [string, number] = ["Sam", 22];
 
let maybeName: string = "";
