import React from "react";
import { useState } from "react";
import Input from "./UI/Input.jsx";
import Button from "./UI/Button.jsx";
import styled from "styled-components";

export default function KeepForm({ onAddNote }) {
  const [text, setText] = useState("");
  const [color, setColor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || !color.trim()) return;
    onAddNote(text, color);
    setText("");
    setColor("");
  };

  const handleText = (e) => setText(e.target.value);
  const handleColor = (e) => setColor(e.target.value);

  return (
    <StyledForm onSubmit={handleSubmit}>
      <StyledInputs>
        <Input
          placeholder="Пожалуйста введите заметку..."
          value={text}
          onChange={handleText}
        />
        <Input
          placeholder="Пожалуйста введите цвет..."
          value={color}
          onChange={handleColor}
        />
      </StyledInputs>

      <Button type="submit">Submit</Button>
    </StyledForm>
  );
}

const StyledForm = styled.form`
  display: flex;
  justify-content: center;

  gap: 16px;
`;

const StyledInputs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
