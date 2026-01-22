import Keep from "./Keep.jsx";
import React from "react";
import styled from "styled-components";

export default function KeepList({ notes }) {
  return (
    <StyledCard>
      {notes.map((item) => (
        <Keep key={item.id} text={item.text} color={item.color} />
      ))}
    </StyledCard>
  );
}

const StyledCard = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 32px;
  flex-wrap: wrap;
`;
