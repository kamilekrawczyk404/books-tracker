import List from "../List.tsx";
import type {Book} from "../../types/types.ts";
import BookPreview from "./BookPreview.tsx";
import {layoutProperties} from "../../layout/layout.ts";
import {useQuery} from "@tanstack/react-query";
import Feedback from "../Feedback.tsx";
import React from "react";


const BooksList: React.FC = () => {
    const {isPending, error, data: books} = useQuery({
        queryKey: ['books'],
        queryFn: async (): Promise<Book[]> =>
            fetch('http://localhost:3000/api/books').then(res => res.json())
    })

    if (isPending) return <span className={`text-neutral-500 ${layoutProperties.font.extraSmall}`}>Pending...</span>

    if (error) return <Feedback title={'Unable to Load Books'}
                                description={'It looks like we\'re having trouble connecting to the server. Please ensure the backend server is running and try reloading the page.'}/>

    return <List className={`grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 ${layoutProperties.gap.large}`}
                 items={books}
                 render={((book) => <BookPreview book={book}/>)} title={"List of your books"}/>
}

export default BooksList;