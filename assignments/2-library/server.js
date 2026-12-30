const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let books = [
  { id: 1, title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam', year: 1999 },
  { id: 2, title: 'The Guide', author: 'R. K. Narayan', year: 1958 }
];
let nextId = 3;

function read(body = {}) {
  const title = String(body.title || '').trim();
  const author = String(body.author || '').trim();
  const year = Number(body.year);
  return title && author && Number.isInteger(year) && year > 0 ? { title, author, year } : null;
}
const invalid = { error: 'Enter a title, an author and a valid year' };

app.get('/api/books', (req, res) => res.json(books));

app.post('/api/books', (req, res) => {
  const data = read(req.body);
  if (!data) return res.status(400).json(invalid);
  const book = { id: nextId++, ...data };
  books.push(book);
  res.status(201).json(book);
});

app.put('/api/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  const data = read(req.body);
  if (!data) return res.status(400).json(invalid);
  res.json(Object.assign(book, data));
});

app.delete('/api/books/:id', (req, res) => {
  const i = books.findIndex(b => b.id === Number(req.params.id));
  if (i < 0) return res.status(404).json({ error: 'Book not found' });
  res.json(books.splice(i, 1)[0]);
});

app.listen(3000, () => console.log('Library: http://localhost:3000'));
