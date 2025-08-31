import type {BookUpdateProperties} from "../types/types.ts";

export const changeBookReadStatus = async (bookId: number, newStatus: boolean) => {
    const response = await fetch(`http://localhost:3000/api/book/${bookId}/status`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({read: newStatus}),
    });
    if (!response.ok) {
        throw new Error('Failed to update book status');
    }
    return response.json();
};

export const updateBook = async ({id, title, author, description, genres}: BookUpdateProperties) => {
    const response = await fetch(`http://localhost:3000/api/book/${id ? "update" : "create"}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({id: id ? id : null, title, author, description, genres})
    })

    if (!response.ok) {
        throw new Error("Failed to update book fields")
    }
    return response.json();
}

export const removeBookHandler = async (bookId: number) => {
    const response = await fetch(`http://localhost:3000/api/book/${bookId}/remove`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error('Failed to remove book');
    }
    return response.json();
};