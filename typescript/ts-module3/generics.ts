function getLastItem<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const numbers: number[] = [5, 10, 15, 20, 25];
const names: string[] = ["Angela", "Betty", "Crystal"];

console.log(getLastItem(numbers));
console.log(getLastItem(names));

function describeCollection<T extends { length: number }>(collection: T): string {
  return `This collection has ${collection.length} items.`;
}

console.log(describeCollection("Hi"));
console.log(describeCollection([10, 20, 30, 40, 50]));

//describeCollection(42);
//This would not compile because a number does not have a length property.