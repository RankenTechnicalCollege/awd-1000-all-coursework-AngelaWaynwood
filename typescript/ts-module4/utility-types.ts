  interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

type ProductPreview = Pick<Product, 'id' | 'name'>;
const preview: ProductPreview = {
  id: 1,
  name: "Laptop"
};

console.log(preview);

type ProductUpdate = Partial<Product>;

function applyUpdate(product: Product, update: ProductUpdate): Product {
    return { ...product, ...update };
}

// Sample product
const product: Product = {
    id: 1,
    name: "Laptop",
    price: 999,
    description: "A portable computer"
};

// Partial update
const update: ProductUpdate = {
    price: 899,
    description: "An updated portable computer"
};

const updatedProduct = applyUpdate(product, update);

console.log(updatedProduct);

type ProductCatalog = Record<string, Product>;

const catalog: ProductCatalog = {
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