import { ReactElement } from 'react';
import PropTypes from "prop-types";

interface CheckBoxProps {
  label: string,
  className?: string,
  checked?: boolean,
  onChange: any,
  value?: string,
  dark?: boolean
}

function CheckBox({ label, className, checked, onChange, value, dark } : CheckBoxProps): ReactElement {
  return (
      <div className={`flex items-center justify-start pl-4 ${className}`}>
        <input
            type="checkbox"
            className={`form-checkbox rounded checked:bg-membio-dark-200 mr-1 checked:text-membio-dark-200`}
            checked={checked}
            onChange={onChange}
            value={value}
        />
        <span className={`${dark ? 'text-white' : 'text-membio-dark-300'} font-normal text-sm leading-6`}>{label}</span>
      </div>
  );
}

CheckBox.defaultProps = {
  dark: true,
}

CheckBox.propTypes = {
  dark: PropTypes.bool,
}

export default CheckBox;
