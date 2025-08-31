import React from 'react'
import type {BookGenre} from "../../types/types.ts";
import FormElementContainer from "./FormElementContainer.tsx";
import Button from "../Button.tsx";
import {layoutProperties} from "../../layout/layout.ts";
import Label from "./Label.tsx";

type BookGenresSelectorProps = {
    genres: BookGenre[] | undefined,
    selectedGenres: BookGenre[],
    onGenreSelect: (selectedGenres: BookGenre[]) => void,
    error: string,
}

const BookGenresSelector: React.FC<BookGenresSelectorProps> = ({genres, selectedGenres, onGenreSelect, error}) => {
    const handleGenreClick = (e: React.MouseEvent<HTMLButtonElement>, genre: BookGenre) => {
        e.preventDefault();
        e.stopPropagation();

        if (selectedGenres.findIndex(sg => sg.id === genre.id) !== -1) {
            onGenreSelect(selectedGenres.filter(sg => sg.id !== genre.id))
        } else {
            onGenreSelect([...selectedGenres, genre])
        }
    }

    if (!genres)
        return <span className={'text-xs text-neutral-500'}>Getting genres...</span>

    return (
        <FormElementContainer isFocused={false} error={error}>
            <Label error={error} id={'bookGenresSelector'} title={"Select book's genres"} isFocused={false}/>
            <div className={`flex flex-wrap ${layoutProperties.gap.small} mt-2`}>
                {genres.map(genre => <Button key={genre.id}
                                             className={selectedGenres.some(g => g.id === genre.id) ? "!border-lime-700 !bg-lime-700/25" : ""}
                                             onClick={(e) => handleGenreClick(e, genre)}>{genre.name}</Button>)}
            </div>
        </FormElementContainer>
    )
}

export default BookGenresSelector