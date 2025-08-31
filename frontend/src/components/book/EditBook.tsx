import React, {useCallback, useContext, useEffect, useRef, useState} from 'react'
import {motion} from "framer-motion";
import {AppContext} from "../../context/AppContext.tsx";
import type {Book, BookGenre, BookUpdateProperties} from "../../types/types.ts";
import {layoutProperties} from "../../layout/layout.ts";
import Button from "../Button.tsx";
import Input from "../form/Input.tsx";
import TextArea from "../form/TextArea.tsx";
import BookGenresSelector from "../form/BookGenresSelector.tsx";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {updateBook} from "../../utils/fetchers.ts";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faClose} from "@fortawesome/free-solid-svg-icons";

type BookFormValues = {
    title: {
        value: string,
        error: string,
    },
    author: {
        value: string,
        error: string,
    }
    description: {
        value: string,
        error: string
    },
    genres: {
        value: BookGenre[],
        error: string
    },
}

const defaultFormValues: BookFormValues = {
    title: {value: '', error: ''},
    author: {value: '', error: ''},
    description: {value: '', error: ''},
    genres: {value: [], error: ''}
}

const EditBook: React.FC = () => {
    const {currentViewingBook, setCurrentViewingBook} = useContext(AppContext)

    const queryClient = useQueryClient();

    const {data: genres} = useQuery({
        queryKey: ['bookGenres'],
        queryFn: async (): Promise<BookGenre[]> => fetch('http://localhost:3000/api/genres').then(res => res.json())
    })

    const {mutate, isPending} = useMutation({
        mutationFn: (bookProperties: BookUpdateProperties) => updateBook(bookProperties),
        onSuccess: (updatedBook: Book) => {
            queryClient.setQueryData(['books'], (oldBooks: Book[] | undefined) => {
                setCurrentViewingBook(null)

                if (!oldBooks) return [updatedBook];

                // updating the book, so replace it in the current list
                if (oldBooks.findIndex(b => b.id === updatedBook.id) !== -1) {
                    return oldBooks.map(b => b.id === updatedBook.id ? updatedBook : b)
                }

                // otherwise add new book
                return [...oldBooks, updatedBook];
            })
        }
    })

    const containerRef = useRef<HTMLDivElement | null>(null)

    const [isVisible, setIsVisible] = useState(false)
    const [formFields, setFormFields] = useState(defaultFormValues)

    const handleFieldChange = useCallback((fieldName: string, value: string | BookGenre[]): void => {
        setFormFields(prev => ({
            ...prev,
            [fieldName]: {
                error: "",
                value
            }
        }))
    }, [])

    const handleEditBook = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const tempFields = {...formFields};

        if (!tempFields.title.value.length) {
            tempFields.title.error = "Title is required!"
        }
        if (!tempFields.author.value.length) {
            tempFields.author.error = "Author name is required!"
        }
        if (tempFields.description.value.length > 300) {
            tempFields.description.error = "Max characters length for description is 300!"
        }
        if (!tempFields.genres.value.length) {
            tempFields.genres.error = "At least one genre is required!"
        }

        if (Object.entries(tempFields).some(([_, values]) => values.error.length > 0)) {
            setFormFields(tempFields)
            return;
        }

        mutate({
            id: currentViewingBook?.id,
            title: formFields.title.value,
            author: formFields.author.value,
            description: formFields.description.value,
            genres: formFields.genres.value
        })
    }

    const handleCloseForm = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();

        setCurrentViewingBook(null)
    }, [])

    useEffect(() => {
        setIsVisible(currentViewingBook !== null)

        if (!currentViewingBook)
            return

        const {title, author, description, bookGenres} = currentViewingBook;

        setFormFields({
            title: {
                value: title,
                error: ''
            },
            author: {
                value: author,
                error: ''
            },
            description: {
                value: description ? description : "",
                error: ''
            },
            genres: {
                value: bookGenres.map(genre => genre.genres),
                error: ''
            }
        })
    }, [currentViewingBook])

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef && containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsVisible(false)
                setCurrentViewingBook(null)
            }
        }

        if (isVisible) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [containerRef, isVisible]);

    return (
        <motion.div ref={containerRef} initial={{
            top: "100%",
            translateY: "100%"
        }}
                    animate={isVisible ? {translateY: "-100%"} : {}}
                    transition={{
                        type: "spring",
                        bounce: 0.1
                    }}
                    className={`lg:max-w-7xl md:max-w-5xl w-full left-1/2 -translate-x-1/2 min-f-content max-h-[75%] fixed z-20 rounded-t-md flex flex-col bg-neutral-900 border-1 border-neutral-700 ${layoutProperties.padding.large} ${layoutProperties.gap.extraLarge}`}>
            <div className={'w-full flex items-center justify-between'}>
                <h3 className={`text-neutral-200 ${layoutProperties.font.extraLarge}`}>{currentViewingBook?.id === undefined ? "Creating" : "Editing"} book</h3>
                <Button
                    onClick={(e) => handleCloseForm(e)}><FontAwesomeIcon icon={faClose} className={'pt-[.35rem]'}
                /></Button>
            </div>
            <form onSubmit={handleEditBook}
                  className={`grid md:grid-cols-2 grid-cols-1 ${layoutProperties.gap.large}`}>
                <Input
                    error={formFields.title.error}
                    value={formFields.title.value}
                    onChange={e => handleFieldChange('title', e.target.value)}
                    name={'title'}
                    placeholder={"Enter title"}
                    title={"Book title"}
                />
                <Input
                    value={formFields.author.value}
                    error={formFields.author.error}
                    onChange={e => handleFieldChange('author', e.target.value)}
                    name={'author'}
                    placeholder={'Enter author name'}
                    title={'Author name'}
                />
                <TextArea
                    value={formFields.description.value}
                    error={formFields.description.error}
                    onChange={e => handleFieldChange('description', e.target.value)}
                    name={'description'}
                    placeholder={"Enter book description"}
                    title={"Book description"}
                    className={'min-h-32'}
                />
                <BookGenresSelector
                    error={formFields.genres.error}
                    selectedGenres={formFields.genres.value}
                    genres={genres}
                    onGenreSelect={updatedGenres => handleFieldChange('genres', updatedGenres)}/>
                <Button isLoading={isPending} className={'md:col-span-2 md:place-self-end md:w-fit w-full'}>Save
                    changes</Button>
            </form>
        </motion.div>
    )
}


export default EditBook