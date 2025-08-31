import React, {useContext} from 'react'
import {AppContext} from "../context/AppContext.tsx";
import {AnimatePresence} from "framer-motion";
import {motion} from "framer-motion";

const Backdrop: React.FC = () => {
    const {currentViewingBook} = useContext(AppContext);

    return (
        <AnimatePresence mode={'popLayout'}>
            {currentViewingBook !== null && (
                <motion.div initial={{opacity: 0}} animate={{opacity: 100}} exit={{opacity: 0}}
                            className={'fixed inset-0 bg-neutral-900/75 backdrop-blur-[2px] z-10'}/>
            )}
        </AnimatePresence>
    )
}

export default Backdrop