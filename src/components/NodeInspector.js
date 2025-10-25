// components/NodeInspector.js
// Inspector panel that appears when a node is selected

import { motion } from 'framer-motion';
import { X, Info, Link, Settings } from 'lucide-react';
import { useStore } from '../store';
import { nodeConfigs } from '../nodes/nodeConfigs';

export const NodeInspector = ({ node, onClose, theme }) => {
  const { edges, updateNodeField } = useStore();
  
  const bgColor = theme === 'dark' ? '#1C2536' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#F3F4F6' : '#111827';
  const secondaryText = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const borderColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const inputBg = theme === 'dark' ? '#0A0E1A' : '#F9FAFB';
  const accentColor = theme === 'dark' ? '#6366F1' : '#4F46E5';

  const config = nodeConfigs[node.type] || {};
  const Icon = config.icon;

  // Get connected edges
  const connectedEdges = edges.filter(
    edge => edge.source === node.id || edge.target === node.id
  );

  const incomingConnections = connectedEdges.filter(edge => edge.target === node.id);
  const outgoingConnections = connectedEdges.filter(edge => edge.source === node.id);

  return (
    <motion.div
      initial={{ x: 320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 320, opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      style={{
        width: 320,
        height: '100%',
        background: bgColor,
        borderLeft: `1px solid ${borderColor}`,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: theme === 'dark' 
          ? '-4px 0 12px rgba(0, 0, 0, 0.3)'
          : '-4px 0 12px rgba(0, 0, 0, 0.1)'
      }}
    >
      <div style={{
        padding: 16,
        borderBottom: `1px solid ${borderColor}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: `${config.color}10`
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {Icon && (
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: `${config.color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${config.color}40`
            }}>
              <Icon size={18} color={config.color} />
            </div>
          )}
          <div>
            <h3 style={{ 
              margin: 0, 
              color: textColor, 
              fontSize: 16,
              fontWeight: 700
            }}>
              {config.label || 'Node'}
            </h3>
            <p style={{
              margin: 0,
              fontSize: 11,
              color: secondaryText,
              marginTop: 2
            }}>
              ID: {node.id}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: textColor,
            cursor: 'pointer',
            padding: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = borderColor}
          onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
        >
          <X size={20} />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
      
        {config.description && (
          <div style={{ marginBottom: 20 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 8
            }}>
              <Info size={14} color={accentColor} />
              <h4 style={{
                margin: 0,
                fontSize: 12,
                color: textColor,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontWeight: 700
              }}>
                Description
              </h4>
            </div>
            <p style={{
              margin: 0,
              fontSize: 13,
              color: secondaryText,
              lineHeight: 1.6
            }}>
              {config.description}
            </p>
          </div>
        )}

        {/* Properties */}
        <div style={{ marginBottom: 20 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 12
          }}>
            <Settings size={14} color={accentColor} />
            <h4 style={{
              margin: 0,
              fontSize: 12,
              color: textColor,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: 700
            }}>
              Properties
            </h4>
          </div>

          {config.fields?.map(field => (
            <div key={field.name} style={{ marginBottom: 16 }}>
              <label style={{
                display: 'block',
                fontSize: 11,
                color: secondaryText,
                marginBottom: 6,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontWeight: 600
              }}>
                {field.label}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  value={node.data[field.name] !== undefined ? node.data[field.name] : field.default}
                  onChange={(e) => updateNodeField(node.id, field.name, e.target.value)}
                  placeholder={field.placeholder}
                  style={{
                    width: '100%',
                    minHeight: 80,
                    padding: 10,
                    background: inputBg,
                    border: `1px solid ${borderColor}`,
                    borderRadius: 6,
                    color: textColor,
                    fontSize: 12,
                    resize: 'vertical',
                    fontFamily: 'monospace',
                    lineHeight: 1.5
                  }}
                />
              ) : field.type === 'select' ? (
                <select
                  value={node.data[field.name] || field.default}
                  onChange={(e) => updateNodeField(node.id, field.name, e.target.value)}
                  style={{
                    width: '100%',
                    padding: 10,
                    background: inputBg,
                    border: `1px solid ${borderColor}`,
                    borderRadius: 6,
                    color: textColor,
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
                  value={node.data[field.name] !== undefined ? node.data[field.name] : field.default}
                  min={field.min}
                  max={field.max}
                  step={field.step || 0.1}
                  onChange={(e) => updateNodeField(node.id, field.name, e.target.value)}
                  style={{
                    width: '100%',
                    padding: 10,
                    background: inputBg,
                    border: `1px solid ${borderColor}`,
                    borderRadius: 6,
                    color: textColor,
                    fontSize: 12
                  }}
                />
              ) : (
                <input
                  type="text"
                  value={node.data[field.name] !== undefined ? node.data[field.name] : field.default}
                  onChange={(e) => updateNodeField(node.id, field.name, e.target.value)}
                  placeholder={field.placeholder}
                  style={{
                    width: '100%',
                    padding: 10,
                    background: inputBg,
                    border: `1px solid ${borderColor}`,
                    borderRadius: 6,
                    color: textColor,
                    fontSize: 12
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Connections */}
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 12
          }}>
            <Link size={14} color={accentColor} />
            <h4 style={{
              margin: 0,
              fontSize: 12,
              color: textColor,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              fontWeight: 700
            }}>
              Connections
            </h4>
          </div>

          {/* Incoming */}
          <div style={{ marginBottom: 12 }}>
            <div style={{
              fontSize: 11,
              color: secondaryText,
              marginBottom: 6,
              fontWeight: 600
            }}>
              Incoming: {incomingConnections.length}
            </div>
            {incomingConnections.map((edge, idx) => (
              <div key={idx} style={{
                padding: 8,
                background: inputBg,
                border: `1px solid ${borderColor}`,
                borderRadius: 4,
                fontSize: 11,
                color: textColor,
                marginBottom: 4
              }}>
                From: <strong>{edge.source}</strong>
                <br />
                Handle: <span style={{ color: '#10B981' }}>{edge.sourceHandle?.split('-').pop()}</span>
              </div>
            ))}
            {incomingConnections.length === 0 && (
              <div style={{ fontSize: 11, color: secondaryText, fontStyle: 'italic' }}>
                No incoming connections
              </div>
            )}
          </div>

          {/* Outgoing */}
          <div>
            <div style={{
              fontSize: 11,
              color: secondaryText,
              marginBottom: 6,
              fontWeight: 600
            }}>
              Outgoing: {outgoingConnections.length}
            </div>
            {outgoingConnections.map((edge, idx) => (
              <div key={idx} style={{
                padding: 8,
                background: inputBg,
                border: `1px solid ${borderColor}`,
                borderRadius: 4,
                fontSize: 11,
                color: textColor,
                marginBottom: 4
              }}>
                To: <strong>{edge.target}</strong>
                <br />
                Handle: <span style={{ color: '#EF4444' }}>{edge.targetHandle?.split('-').pop()}</span>
              </div>
            ))}
            {outgoingConnections.length === 0 && (
              <div style={{ fontSize: 11, color: secondaryText, fontStyle: 'italic' }}>
                No outgoing connections
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: 16,
        borderTop: `1px solid ${borderColor}`,
        background: `${config.color}05`
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 10,
          color: secondaryText
        }}>
          <span>Category: <strong>{config.category}</strong></span>
          <span>Type: <strong>{node.type}</strong></span>
        </div>
      </div>
    </motion.div>
  );
};