import React from 'react'
import {layoutProperties} from "../../layout/layout.ts";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCheck, faXmark} from "@fortawesome/free-solid-svg-icons";
import type {Book} from "../../types/types.ts";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import PopUp from "../PopUp.tsx";
import {changeBookReadStatus} from "../../utils/fetchers.ts";

type BookStatusProps = {
    book: Book
}

const BookStatus: React.FC<BookStatusProps> = ({book}) => {
    const queryClient = useQueryClient();

    const {mutate} = useMutation({
        mutationFn: ({bookId, newStatus}: {
            bookId: number,
            newStatus: boolean
        }) => changeBookReadStatus(bookId, newStatus),
        onSuccess: (updatedBook: Book) => {
            queryClient.setQueryData(['books'], (oldBooks: Book[] | undefined) => {
                if (!oldBooks) return [updatedBook];

                return oldBooks.map(b => b.id === updatedBook.id ? updatedBook : b)
            })
        }
    })

    const handleChangeBookReadStatus = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();

        if (book?.id === undefined)
            return;

        mutate({
            bookId: book.id,
            newStatus: !book.read
        });
    }

    return (
        <button
            onClick={(e) => handleChangeBookReadStatus(e)}
            className={`relative group/popup -ml-1 px-3 py-1 flex items-center rounded-br-md cursor-pointer ${layoutProperties.gap.small} ${book.read ? "bg-lime-700/25 text-lime-500" : "bg-red-800/25 text-red-500"}`}>
            {book.read ? <FontAwesomeIcon icon={faCheck} className={'text-xs'}/> :
                <FontAwesomeIcon icon={faXmark} className={'text-xs'}/>}
            <div
                className={`${layoutProperties.font.extraSmall}`}>Read
            </div>

            <PopUp message={'Change book status'} direction={'top-bottom'}/>
        </button>
    )
}

export default BookStatus