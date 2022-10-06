import React, { ReactElement } from 'react';

interface SelectBoxProps {
    className?: string,
    label?: string,
    type?: string,
    placeholder?: string,
    value: any,
    onChange?: any,
    onBlur?: any,
    onFocus?: any,
    dark: Boolean,
    ref?: any
}
type OptionValue = string | number;

interface Option {
    label: string,
    value?: OptionValue
}

function TopSearchInput({
    className, onChange, type, placeholder, onFocus, onBlur, value, dark
}: SelectBoxProps): ReactElement {
    return (
        <div>
                    <input
                className={`bg-darkgray shadow border-transparent focus:border-transparent focus:ring-0
          appearance-none w-24.5 py-1.6 px-3 leading-tight h-full flex items-center italic ${className}`}
                        onChange={onChange}
                        placeholder={placeholder}
                        value={value}
                        type={type}
                        onBlur={onBlur}
                        onFocus={onFocus}
                    />
                </div>
    );
}

export default TopSearchInput;
