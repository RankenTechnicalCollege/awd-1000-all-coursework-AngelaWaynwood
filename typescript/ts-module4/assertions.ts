interface ParsedUser {
  id: number;
  name: string;
}

function parseUser(json: string): ParsedUser {
  return JSON.parse(json) as ParsedUser;
}

const user = parseUser('{"id": 1, "name": "Ada"}');
console.log(user);

type Student = {
  id: number;
  name: string;
};

const roster: Student[] = [
  { id: 1, name: "Erin"},
  { id: 2, name: "Gabriel"},
  { id:3, name: "Erika"}
];

function getStudentName(id: number): string {
  return roster.find(s => s.id === id)!.name;
}

console.log(getStudentName(2));