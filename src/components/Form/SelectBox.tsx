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
  defaultValue: Option,
  options: Option[],
  onChange: Function,
  dark: Boolean,
}

function SelectBox({
                     className, label, options, onChange, defaultValue, dark,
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
            <Select
                className="form-select rounded w-100 text-xs"
                options={options.sort((a, b) => a.label.localeCompare(b.label))}
                onChange={onChange}
                defaultValue={defaultValue}
            />
          </div>

        </label>
      </div>
  );
}

SelectBox.defaultProps = {
  onChange: () => {
  },
  dark: true,
};

SelectBox.propTypes = {
  className: PropTypes.string,
  onChange: PropTypes.func,
  defaultValue: PropTypes.object,
  dark: PropTypes.bool,
};

export default SelectBox;
