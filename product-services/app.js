const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Route utama
app.get('/', (req, res) => {
  res.send('Server berjalan dengan baik 🚀');
});

// Route produk
app.get('/products', (req, res) => {
  const data = [
    {
      id: 1,
      name: "iPhone 17 Pro Max",
      price: 100,
      Deskripsion: "This is iPhone 17 Pro Max"
    },
    {
      id: 2,
      name: "Microwave",
      price: 150,
      Deskripsion: "This is Microwave"
    },
    {
      id: 3,
      name: "Laptop MacBook",
      price: 200,
      Deskripsion: "This is Laptop MacBook"
    },

    // ---------------- 5 Produk Baru ----------------

    {
      id: 4,
      name: "Samsung Galaxy S25 Ultra",
      price: 120,
      Deskripsion: "This is Samsung Galaxy S25 Ultra"
    },
    {
      id: 5,
      name: "Sony WH-1000XM6 Headphones",
      price: 90,
      Deskripsion: "This is Sony WH-1000XM6 Headphones"
    },
    {
      id: 6,
      name: "Smart TV LG OLED 55 Inch",
      price: 300,
      Deskripsion: "This is Smart TV LG OLED 55 Inch"
    },
    {
      id: 7,
      name: "Philips Blender Pro",
      price: 50,
      Deskripsion: "This is Philips Blender Pro"
    },
    {
      id: 8,
      name: "Canon EOS R8 Camera",
      price: 350,
      Deskripsion: "This is Canon EOS R8 Camera"
    }
  ];

  res.json(data);
});

// Jalankan server
app.listen(3000, '0.0.0.0', () => {
  console.log("Server running on http://0.0.0.0:3000");
});
