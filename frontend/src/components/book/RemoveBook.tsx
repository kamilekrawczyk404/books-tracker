import React from 'react'
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import type {Book} from "../../types/types.ts";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import PopUp from "../PopUp.tsx";
import {removeBookHandler} from "../../utils/fetchers.ts";

type RemoveBookProps = {
    book: Book
}

const RemoveBook: React.FC<RemoveBookProps> = ({book}) => {
    const queryClient = useQueryClient();

    const {mutate} = useMutation({
        mutationFn: (bookId: number) => removeBookHandler(bookId),
        onSuccess: (removedBook: Book) => {
            queryClient.setQueryData(['books'], (oldBooks: Book[] | undefined) => {
                if (!oldBooks) return [];

                return oldBooks.filter(b => b.id !== removedBook.id)
            })
        }
    })

    const handleRemoveBook = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();

        if (!book?.id)
            return;

        mutate(book.id)
    }
    return (
        <button
            onClick={(e) => handleRemoveBook(e)}
            className={'group/popup relative px-3 py-1 bg-red-800/25 text-red-500 rounded-bl-md rounded-tr-md cursor-pointer'}>
            <FontAwesomeIcon icon={faTrash} className={'text-xs'}/>
            <PopUp message={'Remove book'} direction={'top-bottom'}/>
        </button>
    )
}

export default RemoveBook