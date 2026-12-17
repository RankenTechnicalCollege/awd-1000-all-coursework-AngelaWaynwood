"use strict";
function getLastItem(items) {
    return items[items.length - 1];
}
const numbers = [5, 10, 15, 20, 25];
const names = ["Angela", "Betty", "Crystal"];
console.log(getLastItem(numbers));
console.log(getLastItem(names));
function describeCollection(collection) {
    return `This collection has ${collection.length} items.`;
}
console.log(describeCollection("Hi"));
console.log(describeCollection([10, 20, 30, 40, 50]));
//describeCollection(42);
//This would not compile because a number does not have a length property.
