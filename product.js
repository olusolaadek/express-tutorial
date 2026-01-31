const express = require("express");
const router = express.Router();

const products = [
  { id: 1, name: "Product 1", price: 100 },
  { id: 2, name: "Product 2", price: 200 },
  { id: 3, name: "Special Product 1", price: 300 },
  { id: 4, name: "Special Product 2", price: 400 },
];
router.get("/", (req, res) => {
  res.json({
    products: products,
  });
});

router.get("/special", (req, res) => {
  const specialProducts = products.filter((p) =>
    p.name.toLowerCase().includes("special"),
  );
  res.json({ products: specialProducts });
});

router.get("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);
  if (product) {
    res.json(product);
  } else {
    res.status(404).send({ message: "Product not found" });
  }
});

router.post("/", (req, res) => {
  const { name, price } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

module.exports = router;
