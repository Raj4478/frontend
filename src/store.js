// store.js

import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},
  selectedNode: null,
  theme: 'dark',
  sidebarCollapsed: false,

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node]
    });
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    const theme = get().theme;
    const edgeColor = theme === 'dark' ? '#6366F1' : '#4F46E5';
    
    set({
      edges: addEdge({
        ...connection,
        id: `edge-${connection.source}-${connection.target}-${Date.now()}`,
        type: 'smoothstep',
        animated: true,
        style: { 
          stroke: edgeColor, 
          strokeWidth: 2 
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: edgeColor,
          width: 20,
          height: 20
        }
      }, get().edges),
    });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          const updatedNode = {
            ...node,
            data: { ...node.data, [fieldName]: fieldValue }
          };
          
          if (get().selectedNode?.id === nodeId) {
            set({ selectedNode: updatedNode });
          }
          
          return updatedNode;
        }
        return node;
      }),
    });
  },

  setSelectedNode: (node) => {
    set({ selectedNode: node });
  },

  setTheme: (theme) => {
    // Update theme and re-render edges with new color
    const edgeColor = theme === 'dark' ? '#ffffff' : '#ffffff';
    const updatedEdges = get().edges.map(edge => ({
      ...edge,
      style: { 
        stroke: edgeColor, 
        strokeWidth: 2 
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: edgeColor,
        width: 20,
        height: 20
      }
    }));
    
    set({ theme, edges: updatedEdges });
  },

  setSidebarCollapsed: (collapsed) => {
    set({ sidebarCollapsed: collapsed });
  },

  saveWorkflow: () => {
    const { nodes, edges } = get();
    const workflow = { nodes, edges, timestamp: new Date().toISOString() };
    localStorage.setItem('vectorshift-workflow', JSON.stringify(workflow));
    return true;
  },

  loadWorkflow: () => {
    try {
      const saved = localStorage.getItem('vectorshift-workflow');
      if (saved) {
        const workflow = JSON.parse(saved);
        set({
          nodes: workflow.nodes || [],
          edges: workflow.edges || [],
          selectedNode: null
        });
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error loading workflow:', error);
      return false;
    }
  },

  clearWorkflow: () => {
    set({
      nodes: [],
      edges: [],
      selectedNode: null,
      nodeIDs: {}
    });
  }
}));