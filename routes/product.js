const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET a single product by ID
router.get('/:id', async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
      res.json(product);
    } catch (err) {
      res.status(400).json({ error: 'ID inválido o error en la búsqueda' });
    }
  });

// GET all products
router.get('/', async (req, res) => {
    const query = {};
  
    // Filtrado opcional por nombre, precio, o cantidad
    if (req.query.name) {
      query.name = new RegExp(req.query.name, 'i'); // 
    }
    if (req.query.price) {
      query.price = req.query.price;
    }
    if (req.query.quantity) {
      query.quantity = req.query.quantity;
    }
  
    try {
      const products = await Product.find(query);
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

// POST a new product
router.post('/', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT (update) a product by ID
router.put('/:id', async (req, res) => {
    try {
      const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true
      });
      if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });
  
  // DELETE a product by ID
  router.delete('/:id', async (req, res) => {
    try {
      const deleted = await Product.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Producto no encontrado' });
      res.json({ message: 'Producto eliminado', id: deleted._id });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

module.exports = router;
