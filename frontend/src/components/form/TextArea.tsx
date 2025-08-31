import React, {useState} from "react";
import FormElementContainer from "./FormElementContainer.tsx";
import {layoutProperties} from "../../layout/layout.ts";
import Label from "./Label.tsx";

type TextAreaProps = {
    value: string,
    onChange: React.ChangeEventHandler<HTMLTextAreaElement>
    name: string,
    placeholder: string,
    title: string,
    className?: string
    error: string
}

const TextArea: React.FC<TextAreaProps> = ({value, onChange, name, placeholder, title, error, className = ""}) => {
    const [isFocused, setIsFocused] = useState(false)
    const maxLength = 300;

    return (
        <FormElementContainer isFocused={isFocused} error={error}>
            <div
                className={`flex justify-between items-center ${layoutProperties.gap.medium} ${isFocused ? "text-neutral-400" : "text-neutral-500"}`}>
                <Label error={error} isFocused={isFocused} title={title} id={name}/>
                <span className={'text-xs text-nowrap'}>
                    {value.length} / {maxLength}
                </span>
            </div>
            <textarea
                maxLength={maxLength}
                id={name}
                className={`focus:outline-none mt-1 ${className}`}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                name={name}/>
        </FormElementContainer>
    )
}

export default TextArea;