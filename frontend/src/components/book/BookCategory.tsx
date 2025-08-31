import React from 'react'
import {layoutProperties} from "../../layout/layout.ts";

type BookCategoryProps = {
    categoryName: string
}

const BookCategory: React.FC<BookCategoryProps> = ({categoryName}) => {
    return (
        <div
            className={`w-fit rounded-sm px-1 border-1 border-neutral-500 ${layoutProperties.font.extraSmall}`}>{categoryName}</div>
    )
}

export default BookCategory