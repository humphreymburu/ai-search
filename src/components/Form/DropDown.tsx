import React, { useState, useEffect, useRef, ReactElement } from "react";
import { useDispatch } from "react-redux";
import {
    setContentSort,
    unsetContentSort,
} from "@unep/store/slices/Search/search-slice";

interface DropDownProps {
    label?: string,
    options: Option[],
    onSelectedChange?: any
}


type OptionValue = string | number;

interface Option {
    label: string,
    value?: OptionValue
}


function Dropdown({ label, options}: DropDownProps):ReactElement{

    const dispatch = useDispatch();

    // set ref variable
    const ref = useRef<any>();

    useEffect(() => {
        const onBodyClick = (event) => {
            // check if element that was clicked is inside of ref'd component
            // if so no action is required from this event listener so exit
            if (ref.current.contains(event.target)) {
                return;
            }
            // else close the dropdown
        };

        document.body.addEventListener("click", onBodyClick);

        return () => {
            document.body.removeEventListener("click", onBodyClick);
        };
    }, []);

    const [setOption, setSelectedOption] = useState<any>('');

    const handleChange = (option) => {
        let selected = option;
        setSelectedOption(selected);
        option !== '' ? dispatch(setContentSort(selected)) : dispatch(unsetContentSort(selected))
    };

    const renderedOptions = options.map((option) => {
    
        return (
            <li
                key={option.value}
                className="item"
                // on click change selection to current option
                onClick={(e) => {
                    handleChange(option.value)
                }}
            >
            <a href="#" className="block py-2 px-4 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                    {option.label}</a>
            </li>
           
        );
    });

    return (
        <div ref={ref} className="ui form z-10 w-100 bg-white rounded divide-y divide-gray-100 shadow dark:bg-gray-700">
            <div className="py-3 px-4 text-sm text-gray-900 dark:text-white">{label}</div>
                <ul className="py-1 text-sm text-unep-blue">
                        {renderedOptions}
                    </ul>
                </div>
    );
};

export default Dropdown;