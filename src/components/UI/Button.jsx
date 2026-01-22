import styled from "styled-components";

import React from "react";

const Button = ({ children }) => {
  return <StyledButton>{children}</StyledButton>;
};

export default Button;

const StyledButton = styled.button`
  height: 125px;
  width: 300px;
  padding: 12px 28px;
  border-radius: 30px;
  border: none;
  background: #08b9a7;
  color: white;
  cursor: pointer;
  font-size: 38px;
  font-weight: 600;
  transition: 0.2s;

  &:hover {
    background: #029485;
  }
`;
