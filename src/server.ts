import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
app.use(express.json());
app.use(cors());

interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
}

let books: Book[] = [
  { id: '1', title: 'Mulheres que correm com os lobos', author: 'Clarissa Pinkola Estés', price: 59.90 },
  { id: '2', title: 'A maldição do tigre', author: 'Colleen Houck', price: 35.50 },
  { id: '3', title: 'Cilada', author: 'Harlan Coben', price: 45.00 },
  { id: '4', title: 'O morro dos ventos uivantes', author: 'Emily Brontë', price: 55.00 },
  { id: '5', title: 'A paciente silenciosa', author: 'Alex Michaelides', price: 60.00 }
];

app.get('/', (req: Request, res: Response) => {
  res.send('API de Livros Funcionando!');
});

app.get('/books', (req: Request, res: Response) => {
  res.json(books);
});

app.post('/books', (req: Request, res: Response) => {
  const { title, author, price } = req.body;
  
  if (!title || !author || !price) {
    return res.status(400).json({ error: 'Título, autor e preço são obrigatórios' });
  }

  const newBook: Book = {
    id: uuidv4(),
    title,
    author,
    price: parseFloat(price)
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, author, price } = req.body;

  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex < 0) {
    return res.status(404).json({ error: 'Livro não encontrado' });
  }

  const updatedBook: Book = {
    id: books[bookIndex]!.id,
    title,
    author,
    price: typeof price === 'string' ? parseFloat(price) : price
  };
  books[bookIndex] = updatedBook;

  res.json(updatedBook);
});

app.delete('/books/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const bookIndex = books.findIndex(b => b.id === id);

  if (bookIndex < 0) {
    return res.status(404).json({ error: 'Livro não encontrado' });
  }

  books.splice(bookIndex, 1);
  res.status(204).send();
});

const PORT = 3333;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor de Livros rodando na porta ${PORT}`);
});