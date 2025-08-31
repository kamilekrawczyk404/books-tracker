import React, {useContext} from "react";
import type {Book} from "../../types/types.ts";
import {layoutProperties} from "../../layout/layout.ts";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faBook, faStar} from "@fortawesome/free-solid-svg-icons";
import {motion} from "framer-motion";
import {AppContext} from "../../context/AppContext.tsx";
import BookStatus from "./BookStatus.tsx";
import RemoveBook from "./RemoveBook.tsx";
import PopUp from "../PopUp.tsx";
import BookCategory from "./BookCategory.tsx";

type BookPreviewProps = {
    book: Book,
}


const BookPreview: React.FC<BookPreviewProps> = ({book}) => {
    const {setCurrentViewingBook} = useContext(AppContext);

    return (
        <motion.div
            onClick={() => setCurrentViewingBook(book)}
            initial={{opacity: 0, y: -10}}
            whileInView={{opacity: 100, y: 0}}
            viewport={{once: true, amount: .5}}
            transition={{
                type: "spring",
                bounce: 0.1
            }}
            className={`group/parent relative flex flex-col w-full h-full rounded-md bg-neutral-800 cursor-pointer`}>
            <div
                className={'flex items-center justify-center relative text-neutral-600 transition-colors'}>
                <div className={`flex h-8 w-full justify-between`}>
                    <div className={'flex'}>
                        <div
                            className={`group/popup relative z-10 bg-neutral-900 px-3 rounded-br-md rounded-tl-md flex items-center cursor-default ${layoutProperties.gap.small}`}>
                            <FontAwesomeIcon icon={faStar} className={'text-xs text-yellow-600'}/>
                            <span className={`${layoutProperties.font.extraSmall}`}>
                                {book.rating}
                            </span>
                            <PopUp message={'Rating'} direction={'top-bottom'}/>
                        </div>
                        <BookStatus book={book}/>
                    </div>
                </div>

                <RemoveBook book={book}/>
            </div>
            <div className={`flex`}>
                <div className={'basis-36 flex items-center justify-center'}>
                    <FontAwesomeIcon icon={faBook}
                                     className={'group-hover/parent:text-neutral-500 text-neutral-600 transition-colors text-7xl ml-3'}/>
                </div>

                <div
                    className={`basis-full flex flex-col ${layoutProperties.gap.medium} ${layoutProperties.font.medium} ${layoutProperties.padding.medium}`}>
                    <div className={'flex flex-col'}>
                        <h4 className={`${layoutProperties.font.large} line-clamp-1`}>{book.title}</h4>
                        <span className={`${layoutProperties.font.small} line-clamp-1`}>by {book.author}</span>
                    </div>
                    <p className={`${layoutProperties.font.medium} text-neutral-500 line-clamp-3`}>{book.description}</p>
                    <div
                        className={`flex flex-wrap w-full ${layoutProperties.gap.medium}`}>{book.bookGenres.map((bookGenre, index) => (
                        <BookCategory key={index} categoryName={bookGenre.genres.name}/>
                    ))}</div>
                </div>
            </div>
        </motion.div>)
}

export default BookPreview