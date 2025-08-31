import React, {type ReactNode} from 'react'
import {layoutProperties} from "../../layout/layout.ts";

type FormElementContainerProps = {
    children: ReactNode,
    isFocused: boolean,
    error: string
}

const FormElementContainer: React.FC<FormElementContainerProps> = ({children, error, isFocused}) => {
    const borderColor = error.length > 0
        ? (isFocused ? "border-red-700" : "border-red-800")
        : (isFocused ? "border-neutral-600" : "border-neutral-700");

    return (
        <div
            className={`relative w-full flex flex-col border-1 text-neutral-200 rounded-md bg-neutral-800 transition-colors ${layoutProperties.padding.medium} ${borderColor}`}
        >{children}
        </div>
    )
}

export default FormElementContainer