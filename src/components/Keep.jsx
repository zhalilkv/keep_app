import styled from "styled-components";
import React from "react";

export default function Keep({ text, color }) {
  return <Card style={{ backgroundColor: color }}>{text}</Card>;
}

const Card = styled.div`
  padding: 16px;
  margin: 30px;
  border-radius: 12px;
  min-width: 400px;
  height: 150px;
  color: black;
  font-size: 26px;
  font-weight: 500;
`;
