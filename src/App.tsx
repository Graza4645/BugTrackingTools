import React, { useState, useEffect } from "react";
import BugInput from "./BugInput";
import BugDisplay from "./BugDisplay";

const App: React.FC = () => {
  const [bugs, setBugs] = useState<string[]>([]);

  // Load saved bugs when the app starts
  useEffect(() => {
    const savedBugs = JSON.parse(localStorage.getItem("bugs") || "[]");
    setBugs(savedBugs);
  }, []);

  const handleAddBug = (bug: string) => {
    const newBugs = [...bugs, bug];
    setBugs(newBugs);
    localStorage.setItem("bugs", JSON.stringify(newBugs));
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        border: "3px solid black",
        display: "flex",
        flexDirection: "column",
        padding: "10px",
        boxSizing: "border-box",
      }}
    >
      {/* Title */}
      <h4
        style={{
          textAlign: "center",
          marginBottom: "10px",
        }}
      >
        Bug Tracking Tool
      </h4>

      {/* Input Section */}
      <div
        style={{
          border: "1px solid black",
          borderRadius: "4px",
          padding: "6px",
          marginBottom: "10px",
          flex: "0 0 20%", // take 20% of height
          boxSizing: "border-box",
        }}
      >
        <BugInput onAddBug={handleAddBug} />
      </div>

      {/* Bug List Section */}
      <div
        style={{
          border: "1px solid black",
          borderRadius: "4px",
          padding: "6px",
          flex: "1", // take remaining height
          overflowY: "auto",
          boxSizing: "border-box",
        }}
      >
        <BugDisplay bugs={bugs} />
      </div>
    </div>
  );
};

export default App;
