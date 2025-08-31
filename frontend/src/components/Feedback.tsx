import React from 'react'
import {layoutProperties} from "../layout/layout.ts";

type FeedbackProps = {
    title: string,
    description: string,
}
const Feedback: React.FC<FeedbackProps> = ({title, description}) => {
    return (
        <div
            className={`mx-auto lg:max-w-lg md:max-w-md w-full flex flex-col items-center ${layoutProperties.gap.medium}`}>
            <h4 className={`${layoutProperties.font.extraLarge}`}>
                {title}
            </h4>
            <p className={'text-neutral-500 text-center'}>{description}</p>
        </div>
    )
}

export default Feedback