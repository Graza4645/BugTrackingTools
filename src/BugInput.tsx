import React, { useState } from "react";

interface BugInputProps {
  onAddBug: (bug: string) => void;
}

const BugInput: React.FC<BugInputProps> = ({ onAddBug }) => {
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (description.trim() !== "") {
      onAddBug(description);
      setDescription("");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h4>Add Bug Description</h4>
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter bug description"
        style={{
          padding: "12px",   // more inner space
          width: "400px",    // wider
          height: "50px",    // taller
          fontSize: "16px",  // larger text
        }}
      />
      <button
        onClick={handleAdd}
        style={{
          marginLeft: "10px",
          padding: "12px 20px",
          fontSize: "16px",
        }}
      >
        Add
      </button>
    </div>
  );
};

export default BugInput;
