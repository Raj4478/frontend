import React from "react";
import { Handle, Position } from "reactflow";
import "../styles/BaseNode.css";

const BaseNode = ({
  title,
  color = "#3b82f6", 
  inputs = [],
  outputs = [],
  children,
}) => {
  return (
    <div
      className="base-node"
      style={{
        border: `2px solid ${color}`,
        borderRadius: 10,
        padding: 10,
        background: "#fff",
        minWidth: 150,
      }}
    >
      <div style={{ fontWeight: "bold", marginBottom: 8 }}>{title}</div>

      {inputs.map((input, i) => (
        <Handle
          key={i}
          type="target"
          position={Position.Left}
          id={input}
          style={{ top: 30 + i * 20 }}
        />
      ))}

      <div>{children}</div>

      {outputs.map((output, i) => (
        <Handle
          key={i}
          type="source"
          position={Position.Right}
          id={output}
          style={{ top: 30 + i * 20 }}
        />
      ))}
    </div>
  );
};

export default BaseNode;
