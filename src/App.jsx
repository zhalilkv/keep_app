import React from "react";
import { useState } from "react";
import KeepForm from "./components/KeepForm.jsx";
import KeepList from "./components/KeepList.jsx";
import styled from "styled-components";

export default function App() {
  const [notes, setNotes] = useState([]);

  const addNote = (text, color) => {
    const newNote = {
      id: crypto.randomUUID(),
      text,
      color,
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  return (
    <StyledBox>
      <KeepForm onAddNote={addNote} />
      <KeepList notes={notes} />
    </StyledBox>
  );
}

const StyledBox = styled.div`
  height: 100vh;
  margin: 0 auto;
  padding-top: 40px;
  background-color: #93c2c2;
`;
