import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';
import { upload, cloudinary } from './cloudinary.js';

dotenv.config();

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
let categories = [
  {
    id: "1",
    name: "Điện thoại",
    description: "Điện thoại thông minh",
    status: "active"
  },
  {
    id: "2", 
    name: "Laptop",
    description: "Máy tính xách tay",
    status: "active"
  },
  {
    id: "3",
    name: "Phụ kiện",
    description: "Phụ kiện điện tử",
    status: "inactive"
  }
];

let products = [
  {
    id: "1",
    code: "SP001",
    name: "iPhone 15 Pro",
    category: "1",
    price: 25000000,
    image: "https://res.cloudinary.com/demo/image/upload/v1234567890/iphone15.jpg",
    status: "active"
  },
  {
    id: "2",
    code: "SP002", 
    name: "MacBook Pro M3",
    category: "2",
    price: 45000000,
    image: "https://res.cloudinary.com/demo/image/upload/v1234567890/macbook.jpg",
    status: "active"
  }
];

// Categories API
app.get('/api/categories', (req, res) => {
  const { page = 1, limit = 5, search = '', status = '' } = req.query;
  
  let filtered = categories.filter(cat => {
    const matchSearch = search ? cat.name.toLowerCase().includes(search.toLowerCase()) : true;
    const matchStatus = status ? cat.status === status : true;
    return matchSearch && matchStatus;
  });

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedData = filtered.slice(startIndex, endIndex);

  res.json({
    data: paginatedData,
    total: filtered.length,
    page: parseInt(page),
    limit: parseInt(limit)
  });
});

app.post('/api/categories', (req, res) => {
  const { name, description, status } = req.body;
  
  if (!name || !description || !status) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newCategory = {
    id: uuidv4(),
    name,
    description,
    status
  };

  categories.push(newCategory);
  res.status(201).json(newCategory);
});

app.put('/api/categories/:id', (req, res) => {
  const { id } = req.params;
  const { name, description, status } = req.body;

  const categoryIndex = categories.findIndex(cat => cat.id === id);
  if (categoryIndex === -1) {
    return res.status(404).json({ error: 'Category not found' });
  }

  categories[categoryIndex] = { ...categories[categoryIndex], name, description, status };
  res.json(categories[categoryIndex]);
});

app.delete('/api/categories/:id', (req, res) => {
  const { id } = req.params;
  const categoryIndex = categories.findIndex(cat => cat.id === id);
  
  if (categoryIndex === -1) {
    return res.status(404).json({ error: 'Category not found' });
  }

  categories.splice(categoryIndex, 1);
  res.status(204).send();
});

// Products API
app.get('/api/products', (req, res) => {
  const { page = 1, limit = 5, search = '', status = '' } = req.query;
  
  let filtered = products.filter(product => {
    const searchText = search.toLowerCase();
    const matchSearch = search ? 
      (product.name.toLowerCase().includes(searchText) || 
       product.code.toLowerCase().includes(searchText)) : true;
    const matchStatus = status ? product.status === status : true;
    return matchSearch && matchStatus;
  });

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedData = filtered.slice(startIndex, endIndex);

  res.json({
    data: paginatedData,
    total: filtered.length,
    page: parseInt(page),
    limit: parseInt(limit)
  });
});

app.post('/api/products', (req, res) => {
  const { code, name, category, price, image, status } = req.body;
  
  if (!code || !name || !category || !price || !status) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newProduct = {
    id: uuidv4(),
    code,
    name,
    category,
    price: parseFloat(price),
    image: image || '',
    status
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const { code, name, category, price, image, status } = req.body;

  const productIndex = products.findIndex(product => product.id === id);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  products[productIndex] = { 
    ...products[productIndex], 
    code, 
    name, 
    category, 
    price: parseFloat(price), 
    image, 
    status 
  };
  res.json(products[productIndex]);
});

app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(product => product.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  products.splice(productIndex, 1);
  res.status(204).send();
});

// Upload image endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    res.json({
      url: req.file.path,
      public_id: req.file.filename
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Delete image endpoint
app.delete('/api/upload/:public_id', async (req, res) => {
  try {
    const { public_id } = req.params;
    const result = await cloudinary.uploader.destroy(public_id);
    res.json(result);
  } catch (error) {
    console.error('Delete image error:', error);
    res.status(500).json({ error: 'Delete failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});