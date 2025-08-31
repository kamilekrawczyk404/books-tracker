import React, {useContext} from 'react'
import {layoutProperties} from "../layout/layout.ts";
import Button from "./Button.tsx";
import {AppContext} from "../context/AppContext.tsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAdd} from "@fortawesome/free-solid-svg-icons";

const Navigation: React.FC = () => {
    const {setCurrentViewingBook} = useContext(AppContext);

    const handleOpenModal = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();

        setCurrentViewingBook({
            id: undefined,
            author: "",
            title: "",
            description: "",
            bookGenres: [],
            read: false,
            rating: 0,
            reviews: 0,
        })
    }
    return (
        <nav
            className={`${layoutProperties.padding.large} z-20 h-18 flex items-center w-full border-b-1 border-neutral-700 fixed top-0 left-0 bg-neutral-900`}>
            <div className={'md:max-w-7xl w-full mx-auto flex items-center justify-between'}>
                <div>
                    <h2 className={'text-xl font-semibold'}>Books tracker 📚</h2>
                </div>
                <div>
                    <Button onClick={(e) => handleOpenModal(e)}>
                        <span>New Book</span>
                        <FontAwesomeIcon icon={faAdd} className={'ml-1'}/>
                    </Button>
                </div>
            </div>
        </nav>
    )
}

export default Navigation