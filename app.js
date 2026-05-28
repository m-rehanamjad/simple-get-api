const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Sample book data (20 books)
const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 3, title: "1984", author: "George Orwell" },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen" },
    { id: 5, title: "The Catcher in the Rye", author: "J.D. Salinger" },
    { id: 6, title: "The Hobbit", author: "J.R.R. Tolkien" },
    { id: 7, title: "Moby Dick", author: "Herman Melville" },
    { id: 8, title: "War and Peace", author: "Leo Tolstoy" },
    { id: 9, title: "Jane Eyre", author: "Charlotte Brontë" },
    { id: 10, title: "The Odyssey", author: "Homer" },
    { id: 11, title: "Crime and Punishment", author: "Fyodor Dostoevsky" },
    { id: 12, title: "The Alchemist", author: "Paulo Coelho" },
    { id: 13, title: "Brave New World", author: "Aldous Huxley" },
    { id: 14, title: "The Lord of the Rings", author: "J.R.R. Tolkien" },
    { id: 15, title: "Frankenstein", author: "Mary Shelley" },
    { id: 16, title: "Dracula", author: "Bram Stoker" },
    { id: 17, title: "The Chronicles of Narnia", author: "C.S. Lewis" },
    { id: 18, title: "The Picture of Dorian Gray", author: "Oscar Wilde" },
    { id: 19, title: "Wuthering Heights", author: "Emily Brontë" },
    { id: 20, title: "The Kite Runner", author: "Khaled Hosseini" }
];

// Route 1: GET /
app.get('/', (req, res) => {
    res.json({ 
        message: "Welcome to the Book Recommendation API!",
        endpoints: {
            "/": "GET - This message",
            "/books": "GET - Get all 20 books",
            "/sfm": "POST - Get a random book recommendation (requires { username })"
        }
    });
});

// Route 2: GET /books - returns all 20 books
app.get('/books', (req, res) => {
    res.json({
        total: books.length,
        books: books
    });
});

// Route 3: POST /sfm - takes username and returns random book recommendation
app.post('/sfm', (req, res) => {
    const { username } = req.body;
    
    // Validate that username is provided
    if (!username) {
        return res.status(400).json({ 
            error: "Username is required",
            example: { username: "John" }
        });
    }
    
    // Get a random book from the list
    const randomIndex = Math.floor(Math.random() * books.length);
    const randomBook = books[randomIndex];
    
    // Send the personalized message
    res.json({
        message: `Hi, ${username} you should read ${randomBook.title}`,
        recommended_book: randomBook
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});