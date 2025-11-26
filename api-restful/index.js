import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Contoh endpoint GET
app.get('/api', (req, res) => {
  res.json({ message: 'API Restful berjalan dengan Express!' });
});

// Contoh endpoint POST
app.post('/api/task', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Judul tugas wajib diisi.' });
  }
  // Simulasi penyimpanan data
  res.status(201).json({ id: Date.now(), title });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
