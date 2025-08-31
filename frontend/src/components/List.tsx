import {type ReactNode} from 'react'
import {layoutProperties} from "../layout/layout.ts";
import Feedback from "./Feedback.tsx";

interface ListProps<T> {
    items: T[]
    render: (item: T) => (ReactNode),
    title: string
    className?: string
}

const List = <T, >({items, render, title, className = ""}: ListProps<T>) => {
    return (
        <div className={`flex flex-col ${layoutProperties.gap.large}`}>
            <div className={'flex flex-col'}>
                <h2 className={`${layoutProperties.font.extraLarge} font-semibold`}>{title}</h2>
                <span className={'text-xs text-neutral-500'}> ({items.length} items)</span>
            </div>
            {items && items.length > 0 ? (
                <ul className={className}>
                    {items.map((item, index) => (
                        <li key={index}>
                            {render(item)}
                        </li>
                    ))}
                </ul>
            ) : <Feedback
                title={'Your Library is Empty!'}
                description={"It looks like you haven't added any books to your collection yet. Start building your library by adding your favorite titles."}
            />}
        </div>
    )
}

export default List