import express from 'express';
import cors from 'cors'
import {PrismaClient} from '@prisma/client';

const app = express()
const port = process.env.PORT || 3000
const prisma = new PrismaClient()

app.use(cors())
app.use(express.json())

// default endpoint
app.get('/', (req, res) => {
    res.send("<h3>Server is running!</h3>");
})

// status of api
app.get('/api/status', (req, res) => {
    res.status(200).json({status: "API is running"});
})

// getting all books
app.get('/api/books', async (req, res) => {
    try {
        const books = await prisma.books.findMany({
            include: {
                bookGenres: {
                    include: {
                        genres: true
                    }
                }
            }
        })

        res.status(200).json(books)
    } catch (error) {
        console.log(error)
        res.status(500).json({status: 500, error})
    }
})

// getting all books genres
app.get('/api/genres', async (req, res) => {
    try {
        const bookGenres = await prisma.genres.findMany()

        res.status(200).json(bookGenres)
    } catch (error) {
        console.log(error)
        res.status(500).json({status: 500, error})
    }
})

app.patch('/api/book/create', async (req, res) => {
    const {title, author, description, genres} = req.body;

    try {
        // create a new book
        const book = await prisma.books.create({
            data: {
                title,
                author,
                description,
                bookGenres: {
                    create: genres.map((genre: { id: number }) => ({
                        genreId: genre.id
                    }))
                }
            },
        })

        // fetch the book with its genres to return a complete object
        const finalBook = await prisma.books.findUnique({
            where: {id: book.id},
            include: {
                bookGenres: {
                    include: {
                        genres: true
                    }
                }
            }
        });

        res.status(200).json(finalBook);
    } catch (error) {
        console.error(error)
        res.status(500).json({status: 500, error})
    }
})

// updating already stored book
app.patch('/api/book/update', async (req, res) => {
    const {id, title, author, description, genres} = req.body;

    try {
        // update existing book
        const updatedBook = await prisma.books.update({
            where: {id: Number(id)},
            data: {
                title,
                author,
                description,
            },
        });

        // disconnect all existing genres
        await prisma.bookGenres.deleteMany({
            where: {
                bookId: updatedBook.id,
            }
        });

        // connect the new genres
        await prisma.bookGenres.createMany({
            data: genres.map((genre: { id: number }) => ({
                bookId: updatedBook.id,
                genreId: genre.id,
            }))
        });

        // find updated book
        const finalBook = await prisma.books.findUnique({
            where: {
                id: updatedBook.id
            },
            include: {
                bookGenres: {
                    include: {
                        genres: true
                    }
                }
            }
        })

        res.status(200).json(finalBook);
    } catch (error) {
        console.error(error)
        res.status(500).json({status: 500, error})
    }
})

// changing read status of the book
app.patch('/api/book/:id/status', async (req, res) => {
    const {id} = req.params
    const {read} = req.body;

    if (typeof read !== 'boolean') {
        return res.status(400).json({error: 'Invalid "read" status provided.'});
    }

    try {
        const updatedBook = await prisma.books.update({
            where: {
                id: Number(id)
            },
            data: {
                read
            },
            include: {
                bookGenres: {
                    include: {
                        genres: true
                    }
                }
            }
        });
        res.status(200).json(updatedBook);
    } catch (error) {
        res.status(500).json({status: 500, error})
    }
})

// removing a selected book
app.delete('/api/book/:id/remove', async (req, res) => {
    const {id} = req.params;

    try {
        await prisma.bookGenres.deleteMany({
            where: {
                bookId: Number(id)
            }
        });

        const removedBook = await prisma.books.delete({
            where: {
                id: Number(id)
            }
        });

        res.status(200).json(removedBook)
    } catch (error) {
        console.log(error)
        res.status(500).json({status: 500, error})
    }
});

app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`)
})