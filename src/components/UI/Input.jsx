import styled from "styled-components";

import React from "react";

const Input = ({ value, placeholder, onChange, ...rest }) => {
  return (
    <StyledInput
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      {...rest}
    />
  );
};

export default Input;

const StyledInput = styled.input`
  font-weight: bold;
  padding: 12px 16px;
  border-radius: 8px;
  border: 2px solid #e5e5e5;
  width: 700px;
  font-size: 20px;
  outline: none;
  font-family: "Comic Relief", sans-serif;
  box-shadow: 0 1px 5px black;

  &:focus {
    border-color: #00bfa6;
  }
`;
