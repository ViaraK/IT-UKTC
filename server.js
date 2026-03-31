import express from "express";
import { openDb } from "./db.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/products", async (req, res) => {
  const db = await openDb();
  const products = await db.all(`
    SELECT p.id, p.title, p.quantity, p.price, p.description, p.image,
           c.id as categoryId, c.name as categoryName
    FROM products p
    LEFT JOIN product_categories pc ON p.id = pc.product_id
    LEFT JOIN categories c ON pc.category_id = c.id
  `);

  const formatted = products.map(p => ({
    id: p.id,
    title: p.title,
    quantity: p.quantity,
    price: p.price,
    description: p.description,
    image: p.image,
    category: p.categoryId ? { id: p.categoryId, name: p.categoryName } : null
  }));

  res.json(formatted);
});

app.post("/add-product", async (req, res) => {
  const { title, quantity, price, description, categoryId, image } = req.body;
  const db = await openDb();
  const result = await db.run(
    `INSERT INTO products (title, quantity, price, description, image)
     VALUES (?, ?, ?, ?, ?) RETURNING *;`,
    [title, quantity, price, description, image]
  );
  res.json(result);

});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
