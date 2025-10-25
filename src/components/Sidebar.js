import React from "react";

const Sidebar = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside
      style={{
        width: 180,
        background: "#f8fafc",
        padding: "10px",
        borderRight: "1px solid #e5e7eb",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "10px" }}>
        🧩 Nodes
      </h3>

      <div
        onDragStart={(e) => onDragStart(e, "inputNode")}
        draggable
        className="node-item"
      >
        Input Node
      </div>

      <div
        onDragStart={(e) => onDragStart(e, "textNode")}
        draggable
        className="node-item"
      >
        Text Node
      </div>

      <div
        onDragStart={(e) => onDragStart(e, "llmNode")}
        draggable
        className="node-item"
      >
        LLM Node
      </div>

      <div
        onDragStart={(e) => onDragStart(e, "outputNode")}
        draggable
        className="node-item"
      >
        Output Node
      </div>

      <style jsx>{`
        .node-item {
          background: white;
          border: 1px solid #cbd5e1;
          padding: 6px 10px;
          border-radius: 6px;
          margin-bottom: 8px;
          cursor: grab;
          font-size: 0.9rem;
          transition: all 0.2s ease-in-out;
        }
        .node-item:hover {
          background: #e0f2fe;
          border-color: #3b82f6;
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
