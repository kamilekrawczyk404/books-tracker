import React, {createContext, type ReactNode, useState} from 'react'
import type {Book} from "../types/types.ts";

interface AppContextType {
    currentViewingBook: Book | null,
    setCurrentViewingBook: React.Dispatch<React.SetStateAction<Book | null>>
}

export const AppContext = createContext<AppContextType>({
    currentViewingBook: null,
    setCurrentViewingBook: () => {
    }
})

interface AppProviderProps {
    children: ReactNode
}

export const AppProvider: React.FC<AppProviderProps> = ({children}) => {
    const [currentViewingBook, setCurrentViewingBook] = useState<Book | null>(null);

    const value = {currentViewingBook, setCurrentViewingBook}

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}
