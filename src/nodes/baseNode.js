// nodes/baseNode.js
// Base node component with abstraction for all node types

import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { motion } from 'framer-motion';

export const BaseNode = ({ id, data, selected, config }) => {
  const [nodeData, setNodeData] = useState(data);

  useEffect(() => {
    setNodeData(data);
  }, [data]);

  // Extract variables from text for dynamic handles (Part 3)
  const extractVariables = (text) => {
    if (!text) return [];
    const regex = /\{\{(\s*\w+\s*)\}\}/g;
    const matches = [...text.matchAll(regex)];
    return [...new Set(matches.map(m => m[1].trim()))];
  };

  const variables = config.dynamicHandles && nodeData.text ? extractVariables(nodeData.text) : [];

  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, type: 'spring' }}
      className="base-node"
      style={{
        minWidth: config.width || 220,
        minHeight: config.height || 'auto',
        background: 'linear-gradient(135deg, #1C2536 0%, #242D3E 100%)',
        border: selected ? `2px solid ${config.color}` : '2px solid #374151',
        borderRadius: 12,
        boxShadow: selected 
          ? `0 8px 24px ${config.color}40, 0 0 0 3px ${config.color}20`
          : '0 4px 12px rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s ease',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <div style={{
        padding: '12px 16px',
        background: `${config.color}20`,
        borderBottom: '1px solid #374151',
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }}>
        {Icon && <Icon size={18} color={config.color} />}
        <span style={{ 
          color: '#F3F4F6', 
          fontWeight: 600,
          fontSize: 14,
          flex: 1
        }}>
          {config.label}
        </span>
        <span style={{
          fontSize: 10,
          color: '#9CA3AF',
          background: '#0A0E1A',
          padding: '2px 6px',
          borderRadius: 4
        }}>
          {id.split('-')[1]}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: 16 }}>
        {config.description && (
          <p style={{
            fontSize: 11,
            color: '#9CA3AF',
            marginBottom: 12,
            marginTop: 0
          }}>
            {config.description}
          </p>
        )}

        {config.fields?.map(field => (
          <div key={field.name} style={{ marginBottom: 12 }}>
            <label style={{ 
              fontSize: 11, 
              color: '#9CA3AF',
              display: 'block',
              marginBottom: 4,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: 600
            }}>
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                value={nodeData[field.name] !== undefined ? nodeData[field.name] : field.default}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setNodeData(prev => ({ ...prev, [field.name]: newValue }));
                  if (window.updateNodeField) {
                    window.updateNodeField(id, field.name, newValue);
                  }
                }}
                placeholder={field.placeholder}
                style={{
                  width: '100%',
                  minHeight: 60,
                  maxHeight: 200,
                  padding: 8,
                  background: '#0A0E1A',
                  border: '1px solid #374151',
                  borderRadius: 6,
                  color: '#F3F4F6',
                  fontSize: 12,
                  resize: 'vertical',
                  fontFamily: 'monospace',
                  lineHeight: 1.5
                }}
              />
            ) : field.type === 'select' ? (
              <select
                value={nodeData[field.name] || field.default}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setNodeData(prev => ({ ...prev, [field.name]: newValue }));
                  if (window.updateNodeField) {
                    window.updateNodeField(id, field.name, newValue);
                  }
                }}
                style={{
                  width: '100%',
                  padding: 8,
                  background: '#0A0E1A',
                  border: '1px solid #374151',
                  borderRadius: 6,
                  color: '#F3F4F6',
                  fontSize: 12,
                  cursor: 'pointer'
                }}
              >
                {field.options?.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : field.type === 'number' ? (
              <input
                type="number"
                value={nodeData[field.name] !== undefined ? nodeData[field.name] : field.default}
                min={field.min}
                max={field.max}
                step={field.step || 0.1}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setNodeData(prev => ({ ...prev, [field.name]: newValue }));
                  if (window.updateNodeField) {
                    window.updateNodeField(id, field.name, newValue);
                  }
                }}
                style={{
                  width: '100%',
                  padding: 8,
                  background: '#0A0E1A',
                  border: '1px solid #374151',
                  borderRadius: 6,
                  color: '#F3F4F6',
                  fontSize: 12
                }}
              />
            ) : (
              <input
                type="text"
                value={nodeData[field.name] !== undefined ? nodeData[field.name] : field.default}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setNodeData(prev => ({ ...prev, [field.name]: newValue }));
                  if (window.updateNodeField) {
                    window.updateNodeField(id, field.name, newValue);
                  }
                }}
                placeholder={field.placeholder}
                style={{
                  width: '100%',
                  padding: 8,
                  background: '#0A0E1A',
                  border: '1px solid #374151',
                  borderRadius: 6,
                  color: '#F3F4F6',
                  fontSize: 12
                }}
              />
            )}
            
            {/* Show variable indicators for text fields */}
            {field.name === 'text' && variables.length > 0 && (
              <div style={{ marginTop: 6, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {variables.map(v => (
                  <span key={v} style={{
                    fontSize: 9,
                    padding: '2px 6px',
                    background: '#F59E0B20',
                    color: '#F59E0B',
                    borderRadius: 4,
                    border: '1px solid #F59E0B40'
                  }}>
                    {v}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Static Handles */}
      {config.handles?.map((handle, idx) => (
        <Handle
          key={`${handle.type}-${handle.id}-${idx}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.id}`}
          style={{
            top: handle.top ? `${handle.top}%` : undefined,
            width: 12,
            height: 12,
            background: config.color,
            border: '2px solid #1C2536',
            boxShadow: `0 0 8px ${config.color}80`,
            transition: 'all 0.2s ease'
          }}
        >
          {handle.label && (
            <div style={{
              position: 'absolute',
              [handle.position === Position.Left ? 'right' : 'left']: 18,
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: 9,
              color: '#9CA3AF',
              whiteSpace: 'nowrap',
              background: '#1C2536',
              padding: '2px 6px',
              borderRadius: 4,
              fontWeight: 600
            }}>
              {handle.label}
            </div>
          )}
        </Handle>
      ))}

      {/* Dynamic Variable Handles (Part 3) */}
      {variables.map((variable, idx) => (
        <Handle
          key={`var-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{
            top: `${35 + (idx * 15)}%`,
            width: 10,
            height: 10,
            background: '#F59E0B',
            border: '2px solid #1C2536',
            boxShadow: '0 0 8px #F59E0B80'
          }}
        >
          <div style={{
            position: 'absolute',
            right: 16,
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: 9,
            color: '#F59E0B',
            whiteSpace: 'nowrap',
            fontWeight: 700,
            background: '#1C2536',
            padding: '2px 6px',
            borderRadius: 4
          }}>
            {variable}
          </div>
        </Handle>
      ))}
    </motion.div>
  );
};