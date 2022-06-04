import React, { ReactElement } from 'react';
import Select from 'react-select';
import PropTypes from 'prop-types';

type OptionValue = string | number;

interface Option {
    label: string,
    value?: OptionValue
}

interface SelectBoxProps {
    className?: string,
    label?: string,
    type?: string,
    placeholder?: string,
    value: any,
    //options: Option[],
    onChange?: any,
    //isOptionSelected: boolean,
    dark: Boolean,
    //checked?: Boolean
}

function SearchInput({
    className, label, onChange, type, placeholder, value, dark
}: SelectBoxProps): ReactElement {
    return (
        <div className={`w-100 ${label === undefined ? 'pt-0' : 'pt-0'}`}>
            <label>
                {label !== undefined && (
                    <div
                        className={`uppercase ${dark ? 'text-membio-light-400' : 'text-membio-dark-300'} text-xs font-semibold leading-6 ${className}`}
                    >
                        {label}
                    </div>
                )}

                <div className="pt-0 pb-6">
                    <input
                        className="w-full bg-white rounded border 
                        border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 
                        focus:ring-indigo-200 text-xl outline-none text-gray-700 py-3 px-3 
                        leading-8 transition-colors duration-200 ease-in-out w-100"
                        onChange={onChange}
                        placeholder={placeholder}
                        value={value}
                        type={type}
                        

                    />
                </div>

            </label>
        </div>
    );
}

export default SearchInput;
