import React from "react";

interface BugDisplayProps {
  bugs: string[];
}

const BugDisplay: React.FC<BugDisplayProps> = ({ bugs }) => {
  return (
    <div style={{ padding: "6px" ,border : '1px solid black', width : '100%'}}>
      <h2>Bug Descriptions</h2>
      {bugs.length === 0 ? (
        <p>No bugs added yet.</p>
      ) : (
        <ul>
          {bugs.map((bug, index) => (
            <li key={index}>{bug}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BugDisplay;
