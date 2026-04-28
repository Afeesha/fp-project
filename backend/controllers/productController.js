const Product = require("../models/Product");

const getProducts = async (req, res) => {
  try {
    const { category, search, featured } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (featured)  filter.isFeatured = true;
    if (search)    filter.name = { $regex: search, $options: "i" };
    const products = await Product.find(filter);
    res.json(products);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) { res.status(400).json({ message: err.message }); }
};

const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };