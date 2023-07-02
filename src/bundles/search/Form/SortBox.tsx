import type { ReactElement } from "react";
import Select from "react-select";

type OptionValue = string | number;

interface Option {
  label: string;
  value?: OptionValue;
}

interface SelectBoxProps {
  className?: string;
  label?: string;
  defaultValue: Option;
  options: Option[];
  onChange?: any;
  //isOptionSelected: boolean,
  dark: boolean;
  checked?: boolean;
  value: any;
  isSearchable?: boolean;
  isMulti: boolean;
  isClearable: boolean;
  backspaceRemovesValue: boolean;
  IsMulti: boolean;
}

function SelectBox({
  className,
  label,
  options,
  onChange,
  value,
  defaultValue,
  dark,
}: SelectBoxProps): ReactElement {
  return (
    <div className={`w-100 ${label === undefined ? "pt-1" : "pt-1"}`}>
      <label>
        {label !== undefined && (
          <div
            className={`uppercase ${
              dark ? "text-membio-light-400" : "text-membio-dark-300"
            } text-xs font-semibold leading-6 ${className}`}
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
            //checked={false}
            value={value}
            isMulti={false}
            isSearchable={false}
            //getOptionLabel={(option: Option) => option.label}
            //getOptionValue={(option: Option) => option.value}
            // options={options}
            isClearable={false}
            backspaceRemovesValue={false}
            //onChange={onchange}
          />
        </div>
      </label>
    </div>
  );
}

export default SelectBox;
