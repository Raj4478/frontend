import React from "react";
import BaseNode from "../components/BaseNode";

const MathNode = () => {
  return (
    <BaseNode title="Math Node" color="#f59e0b" inputs={["a", "b"]} outputs={["result"]}>
      <p>Adds two numbers (demo)</p>
    </BaseNode>
  );
};

export default MathNode;
