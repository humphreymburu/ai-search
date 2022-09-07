import React, { ReactElement } from 'react';
import Select from 'react-select';
import PropTypes from 'prop-types';

type OptionValue = string | number;

interface Option {
    label: string,
    value?: OptionValue
}

interface ArrayObjectSelectState {
    selectedOption: Option | null;
}

interface SelectBoxProps {
    className?: string,
    label?: string,
    defaultValue: Option,
    options: Option[],
    onChange?: any,
    //isOptionSelected: boolean,
    dark: Boolean,
    checked?: any,
    value: any,
    isSearchable: Boolean,
    isMulti: boolean,
    //getOptionLabel: string,
    //getOptionValue: Option,
    isClearable: Boolean,
    backspaceRemovesValue: Boolean
    IsMulti: Boolean
}


function SelectBox({
    className, label, options, onChange, isMulti, checked, isSearchable, value, defaultValue, backspaceRemovesValue, isClearable, dark,
}: SelectBoxProps): ReactElement {

    return (
        <div className={`w-100 ${label === undefined ? 'pt-1' : 'pt-1'}`}>
            <label>
                {label !== undefined && (
                    <div
                        className={`uppercase ${dark ? 'text-membio-light-400' : 'text-membio-dark-300'} text-xs font-semibold leading-6 ${className}`}
                    >
                        {label}
                    </div>
                )}

                <div className="pt-0.5">
                    <Select<Option>
                        className="form-select rounded w-100 text-xs"
                        options={options.sort((a, b) => a.label.localeCompare(b.label))}
                        onChange={onChange}
                        defaultValue={defaultValue}
                        checked={checked}
                        value={value}
                        isMulti={isMulti}
                        isSearchable={isSearchable}
                        //getOptionLabel={(option: Option) => option.label}
                        //getOptionValue={(option: Option) => option.value}
                        // options={options}
                        isClearable={isClearable}
                        backspaceRemovesValue={backspaceRemovesValue}
                    //onChange={onchange} 
                    />

                </div>

            </label>
        </div>
    );
}

export default SelectBox;
