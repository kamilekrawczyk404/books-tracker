import React, {useState} from "react";
import FormElementContainer from "./FormElementContainer.tsx";
import Label from "./Label.tsx";

type InputProps = {
    value: string,
    onChange: React.ChangeEventHandler<HTMLInputElement>
    name: string,
    placeholder: string,
    title: string,
    error: string,
}

const Input: React.FC<InputProps> = ({value, onChange, name, placeholder, title, error}) => {
    const [isFocused, setIsFocused] = useState(false)

    return (
        <FormElementContainer isFocused={isFocused} error={error}>
            <Label isFocused={isFocused} id={name} title={title} error={error}/>
            <input
                id={name}
                className={`focus:outline-none mt-1`}
                type={'text'}
                value={value} onChange={onChange}
                placeholder={placeholder}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                name={name}/>
        </FormElementContainer>
    )
}

export default Input