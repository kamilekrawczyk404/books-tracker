import React from 'react'
import {AnimatePresence, motion} from "framer-motion";

type LabelProps = {
    title: string,
    isFocused: boolean,
    id: string,
    error: string
}

const Label: React.FC<LabelProps> = ({title, isFocused, id, error}) => {
    return (
        <div className={'flex w-full justify-between'}>
            <label htmlFor={id}
                   className={`text-xs transition-colors ${isFocused ? "text-neutral-400" : "text-neutral-500"}`}>
                {title}
            </label>
            <AnimatePresence mode={"popLayout"}>
                {error.length > 0 && (
                    <motion.span className={'text-xs text-red-800'} initial={{opacity: 0}} animate={{opacity: 100}}
                                 exit={{opacity: 0}}>{error}</motion.span>
                )}
            </AnimatePresence>
        </div>

    )
}

export default Label