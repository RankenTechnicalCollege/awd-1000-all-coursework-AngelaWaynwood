"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function parseUser(json) {
    return JSON.parse(json);
}
const user = parseUser('{"id": 1, "name": "Ada"}');
console.log(user);
const roster = [
    { id: 1, name: "Erin" },
    { id: 2, name: "Gabriel" },
    { id: 3, name: "Erika" }
];
function getStudentName(id) {
    return roster.find(s => s.id === id).name;
}
console.log(getStudentName(2));
