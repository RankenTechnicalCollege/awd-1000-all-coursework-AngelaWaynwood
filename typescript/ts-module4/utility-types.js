"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const preview = {
    id: 1,
    name: "Laptop"
};
console.log(preview);
function applyUpdate(product, update) {
    return { ...product, ...update };
}
// Sample product
const product = {
    id: 1,
    name: "Laptop",
    price: 999,
    description: "A portable computer"
};
// Partial update
const update = {
    price: 899,
    description: "An updated portable computer"
};
const updatedProduct = applyUpdate(product, update);
console.log(updatedProduct);
const catalog = {
    "1": {
        id: 1,
        name: "Laptop",
        price: 999,
        description: "A portable computer"
    },
    "2": {
        id: 2,
        name: "Keyboard",
        price: 75,
        description: "A mechanical Keyboard"
    }
};
console.log(catalog["1"].name);
