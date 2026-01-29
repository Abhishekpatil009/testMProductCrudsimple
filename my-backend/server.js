import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const port = 5000;
let products = [
  {
    id: 1,
    name: "Laptop",
    price: 60000,
    category: "Electronics",
    stock: 10,
    image: "https://m.media-amazon.com/images/I/71TPda7cwUL._SX679_.jpg"
  },
  {
    id: 2,
    name: "Smartphone",
    price: 25000,
    category: "Electronics",
    stock: 25,
    image: "https://m.media-amazon.com/images/I/71qCOZp9g8L._SX679_.jpg"
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 3500,
    category: "Electronics",
    stock: 40,
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX679_.jpg"
  },
  {
    id: 4,
    name: "Office Chair",
    price: 7000,
    category: "Furniture",
    stock: 12,
    image: "https://m.media-amazon.com/images/I/71bB-sC4xvL._SX679_.jpg"
  },
  {
    id: 5,
    name: "Study Table",
    price: 9000,
    category: "Furniture",
    stock: 8,
    image: "https://m.media-amazon.com/images/I/61UxfxtkYBL._SX679_.jpg"
  },
  {
    id: 6,
    name: "Running Shoes",
    price: 4000,
    category: "Fashion",
    stock: 20,
    image: "https://m.media-amazon.com/images/I/81xXDjojYlL._SX679_.jpg"
  },
  {
    id: 7,
    name: "T-Shirt",
    price: 999,
    category: "Fashion",
    stock: 50,
    image: "https://m.media-amazon.com/images/I/61-r9zOKBCL._SX679_.jpg"
  },
  {
    id: 8,
    name: "Smart Watch",
    price: 5500,
    category: "Electronics",
    stock: 18,
    image: "https://m.media-amazon.com/images/I/61p4P6VnQwL._SX679_.jpg"
  },
  {
    id: 9,
    name: "Backpack",
    price: 2000,
    category: "Accessories",
    stock: 30,
    image: "https://m.media-amazon.com/images/I/81uQx0xk5oL._SX679_.jpg"
  },
  {
    id: 10,
    name: "Water Bottle",
    price: 700,
    category: "Home",
    stock: 60,
    image: "https://m.media-amazon.com/images/I/61u48FEsHLL._SX679_.jpg"
  },
  {
    id: 11,
    name: "Bluetooth Speaker",
    price: 3200,
    category: "Electronics",
    stock: 22,
    image: "https://m.media-amazon.com/images/I/71u3qX+5nUL._SX679_.jpg"
  },
  {
    id: 12,
    name: "Keyboard & Mouse Combo",
    price: 1800,
    category: "Electronics",
    stock: 35,
    image: "https://m.media-amazon.com/images/I/61n0Z1p7M1L._SX679_.jpg"
  }
];


let counterId = products.length + 1;

// CREATE product
app.post("/products", (req, res) => {
  const product = { id: counterId++, ...req.body };
  products.push(product);
  res.json(product);
});

// READ products
app.get("/products", (req, res) => {
  res.json(products);
});

// UPDATE product
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  products = products.map((product) =>
    product.id === id ? { ...product, ...req.body } : product
  );

  res.json({ message: "Updated successfully" });
});

// DELETE product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter((product) => product.id !== id);
  res.json({ message: "Deleted successfully" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
