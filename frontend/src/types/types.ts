export type BookGenre = {
    id: number,
    name: string
}

export type BookGenres = {
    bookId: number,
    genreId: number,
    genres: BookGenre
}

export type Book = {
    id?: number,
    title: string,
    author: string,
    rating?: number,
    description?: string,
    reviews?: number,
    read: boolean,
    bookGenres: BookGenres[]
}

export type BookUpdateProperties = Omit<Book, "rating" | "reviews" | "read" | "bookGenres"> & { genres: BookGenre[] }