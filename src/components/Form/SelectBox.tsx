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
  defaultValue: any,
  options: Option[],
  onChange?: any,
  dark: boolean,
  checked?: any,
  value: any,
  isSearchable: boolean,
  isMulti?: boolean,
  isClearable: boolean,
  backspaceRemovesValue: boolean,
  filterOption: any
  id: number,
  instanceId: number
}


function SelectBox({
  className, label, options, onChange, isMulti,id, instanceId, checked, isSearchable, value, defaultValue, filterOption,
backspaceRemovesValue,  isClearable,  dark,
}: SelectBoxProps): ReactElement {

  return (
      <div className={`w-100 ${label === undefined ? 'pt-1' : 'pt-0'}`}>
        <label>
          {label !== undefined && (
              <div
                  className={`uppercase ${dark ? 'text-membio-light-400' : 'text-membio-dark-300'} text-xs font-semibold leading-6 ${className}`}
              >
                {label}
              </div>
          )}

          <div className="pt-0">
            <Select<Option>
            className="form-select w-100 text-sm  bg-white
                         focus:border-unep-blue focus:bg-white focus:ring-2
                        focus:ring-indigo-200 transition-colors duration-200 ease-in-out w-100"
                options={options.sort((a, b) => a.label.localeCompare(b.label))}
                onChange={onChange}
                defaultValue={defaultValue}
                checked={checked}
                value={value}
                isMulti={isMulti}
                filterOption={filterOption}
                isSearchable={isSearchable}
                isClearable={isClearable}
                backspaceRemovesValue={backspaceRemovesValue}
                id={id}
                instanceId={instanceId}
            />
          </div>
        </label>
      </div>
  );
}

export default SelectBox;
