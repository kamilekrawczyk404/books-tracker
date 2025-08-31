import React from "react";
import {layoutProperties} from "../layout/layout.ts";

type PopUpProps = {
    message: string,
    direction: 'top-bottom' | 'bottom-top'
}

const PopUp: React.FC<PopUpProps> = ({message, direction}) => {
    return (
        <div
            className={`absolute left-1/2 -translate-x-1/2 text-nowrap pointer-events-none rounded-md px-2 py-1 bg-neutral-900 border-1 border-neutral-700 text-neutral-200 opacity-0 group-hover/popup:opacity-100 transition-all  ${layoutProperties.font.extraSmall} ${direction === 'top-bottom' ? 'bottom-full -translate-y-3 group-hover/popup:-translate-y-1 ' : 'top-full translate-y-3 group-hover/popup:translate-y-1 '} `}>
            <div
                className={`absolute left-1/2 -translate-x-1/2 border-5 border-r-transparent border-l-transparent border-neutral-700 ${direction === 'top-bottom' ? 'top-[calc(100%+1px)] border-b-transparent' : 'bottom-[calc(100%+1px)] border-t-transparent'}`}/>
            {message}
        </div>
    )
}

export default PopUp