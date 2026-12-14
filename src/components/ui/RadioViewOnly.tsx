import React from "react";

type RadioOption = {
  label: string;
  value: string;
};

type Props = {
  options: RadioOption[];
  selectedValue: string;
  correctValue: string;
  name: string;
};

export default function RadioViewOnly({ options, selectedValue, correctValue, name }: Props) {
  return (
    <div className="radio-group-readonly">
      {options.map((option) => {
        const isSelected = option.value === selectedValue;
        const isCorrect = option.value === correctValue;

        let stateClass = "";
        if (isCorrect) {
          stateClass = "radio-option-correct";
        } else if (isSelected) {
          stateClass = "radio-option-incorrect";
        }

        return (
          <label
            key={option.value}
            className={`radio-option ${stateClass}`}
          >
            <input
              className="radio-option__input"
              type="radio"
              name={name}
              value={option.value}
              checked={isSelected}
              readOnly
              disabled
              tabIndex={-1}
              aria-label={option.label}
            />
            <span className="radio-option__label">{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}