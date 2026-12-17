interface Course {
  id: number;
  title: string;
  readonly courseCode: string;
  credits?: number;
}

const course1: Course = {
  id: 101,
  title: "Introduction of Programming",
  courseCode: "CS101"
};

// course1.courseCode = "CS102"; // This would not compile because courseCode is readonly.

interface OnlineCourse extends Course {
  platformUrl: string;
}

const course2: OnlineCourse = {
  id: 102,
  title: "Web Development",
  courseCode: "CS102",
  credits: 3,
  platformUrl: "https://www.example.com"
};

console.log(course1);
console.log(course2);