import React, {type ReactNode} from 'react'
import {motion} from "framer-motion";

type ButtonProps = {
    children: ReactNode
    onClick?: React.MouseEventHandler<HTMLButtonElement>,
    className?: string,
    isLoading?: boolean
}

const Button: React.FC<ButtonProps> = ({children, onClick, className = "", isLoading = false}) => {
    return (
        <motion.button
            disabled={isLoading}
            whileTap={isLoading ? {} : {
                scale: 0.985
            }}
            whileHover={isLoading ? {} : {
                scale: 1.015
            }}
            onClick={onClick}
            className={`border-1 border-neutral-700 rounded-sm px-2 py-1 cursor-pointer hover:not(:disabled)border-neutral-600 transition-colors disabled:text-neutral-600 ${className}`}>
            {children}
        </motion.button>
    )
}

export default Button;