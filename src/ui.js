// ui.js
// Main canvas with enhanced styling and features

import { useState, useRef, useCallback, useEffect } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import { InputNode } from "./nodes/inputNode";
import { LLMNode } from "./nodes/llmNode";
import { OutputNode } from "./nodes/outputNode";
import { TextNode } from "./nodes/textNode";
import { KnowledgeBaseNode } from "./nodes/knowledgeBaseNode";
import { ConditionalNode } from "./nodes/conditionalNode";
import { FileLoaderNode } from "./nodes/fileLoaderNode";
import { APINode } from "./nodes/apiNode";
import { TransformNode } from "./nodes/transformNode";
import { AggregatorNode } from "./nodes/aggregatorNode";
import { NodeInspector } from "./components/NodeInspector";
import { motion, AnimatePresence } from "framer-motion";

import "reactflow/dist/style.css";
import { HubSpotNode } from "./nodes/hubspotNode";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  knowledgeBase: KnowledgeBaseNode,
  conditional: ConditionalNode,
  fileLoader: FileLoaderNode,
  api: APINode,
  transform: TransformNode,
  aggregator: AggregatorNode,
  hubspot: HubSpotNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  updateNodeField: state.updateNodeField,
  selectedNode: state.selectedNode,
  setSelectedNode: state.setSelectedNode,
  theme: state.theme,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    updateNodeField,
    selectedNode,
    setSelectedNode,
    theme,
  } = useStore(selector, shallow);

  // Expose updateNodeField globally for BaseNode
  useEffect(() => {
    window.updateNodeField = updateNodeField;
  }, [updateNodeField]);

  const getInitNodeData = (nodeID, type) => {
    let nodeData = { id: nodeID, nodeType: type };
    return nodeData;
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer?.getData("application/reactflow")) {
        const appData = JSON.parse(
          event.dataTransfer.getData("application/reactflow")
        );
        const type = appData?.nodeType;

        if (typeof type === "undefined" || !type) {
          return;
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onNodeClick = useCallback(
    (event, node) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  // Theme colors
  const bgColor = theme === "dark" ? "#0A0E1A" : "#F9FAFB";
  const gridColor = theme === "dark" ? "#374151" : "#E5E7EB";

  // Edge style based on theme
  const edgeStyle = {
    stroke: theme === "dark" ? "#ffffff" : "#4F46E5",
    strokeWidth: 2,
  };

  const connectionLineStyle = {
    stroke: theme === "dark" ? "#ffffff" : "#4F46E5",
    strokeWidth: 2,
  };

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        position: "relative",
      }}
    >
      <div ref={reactFlowWrapper} style={{ flex: 1, height: "100%" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          snapToGrid={true}
          connectionLineType="smoothstep"
          connectionLineStyle={connectionLineStyle}
          defaultEdgeOptions={{
            type: "smoothstep",
            animated: true,
            style: edgeStyle,
          }}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.2}
          maxZoom={4}
          style={{ background: bgColor }}
        >
          <Background
            color={gridColor}
            gap={gridSize}
            size={1}
            style={{ opacity: 0.5 }}
          />
          <Controls
            style={{
              button: {
                backgroundColor: theme === "dark" ? "#1C2536" : "#FFFFFF",
                color: theme === "dark" ? "#F3F4F6" : "#111827",
                borderColor: theme === "dark" ? "#374151" : "#E5E7EB",
              },
            }}
          />
          <MiniMap
            nodeColor={(node) => {
              const nodeTypeColors = {
                customInput: "#10B981",
                customOutput: "#EF4444",
                llm: "#6366F1",
                text: "#8B5CF6",
                knowledgeBase: "#F59E0B",
                conditional: "#EC4899",
                fileLoader: "#14B8A6",
                api: "#06B6D4",
                transform: "#A855F7",
                aggregator: "#F97316",
              };
              return nodeTypeColors[node.type] || "#6366F1";
            }}
            style={{
              backgroundColor: theme === "dark" ? "#1C2536" : "#FFFFFF",
              border: `1px solid ${theme === "dark" ? "#374151" : "#E5E7EB"}`,
            }}
            maskColor={
              theme === "dark"
                ? "rgba(26, 32, 44, 0.8)"
                : "rgba(255, 255, 255, 0.8)"
            }
          />
        </ReactFlow>
      </div>

      {/* Node Inspector Panel */}
      <AnimatePresence>
        {selectedNode && (
          <NodeInspector
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            theme={theme}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
