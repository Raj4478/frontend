// components/AlertModal.js
// Modern modal for displaying pipeline analysis results

import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Activity, GitBranch, Link } from 'lucide-react';

export const AlertModal = ({ data, onClose, theme }) => {
  const bgColor = theme === 'dark' ? '#1C2536' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#F3F4F6' : '#111827';
  const secondaryText = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const borderColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const overlayColor = theme === 'dark' ? 'rgba(10, 14, 26, 0.8)' : 'rgba(0, 0, 0, 0.5)';

  const isSuccess = data.type === 'success';
  const statusColor = isSuccess ? '#10B981' : '#EF4444';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: overlayColor,
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: 20
        }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: bgColor,
            borderRadius: 16,
            boxShadow: theme === 'dark' 
              ? '0 20px 60px rgba(0, 0, 0, 0.5)' 
              : '0 20px 60px rgba(0, 0, 0, 0.2)',
            maxWidth: 500,
            width: '100%',
            overflow: 'hidden',
            border: `1px solid ${borderColor}`
          }}
        >
          {/* Header */}
          <div style={{
            padding: 24,
            borderBottom: `1px solid ${borderColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: `${statusColor}10`
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {isSuccess ? (
                <CheckCircle size={28} color={statusColor} />
              ) : (
                <AlertCircle size={28} color={statusColor} />
              )}
              <div>
                <h2 style={{
                  margin: 0,
                  fontSize: 20,
                  fontWeight: 700,
                  color: textColor
                }}>
                  {data.title}
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: textColor,
                cursor: 'pointer',
                padding: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 6,
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = borderColor}
              onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div style={{ padding: 24 }}>
            {isSuccess && data.data ? (
              <div>
                {/* Stats Cards */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  marginBottom: 20
                }}>
                  {/* Nodes Card */}
                  <div style={{
                    padding: 16,
                    background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
                    border: `1px solid ${borderColor}`,
                    borderRadius: 8
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 8
                    }}>
                      <Activity size={16} color="#6366F1" />
                      <span style={{
                        fontSize: 11,
                        color: secondaryText,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        fontWeight: 600
                      }}>
                        Nodes
                      </span>
                    </div>
                    <div style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: textColor
                    }}>
                      {data.data.num_nodes}
                    </div>
                  </div>

                  {/* Edges Card */}
                  <div style={{
                    padding: 16,
                    background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
                    border: `1px solid ${borderColor}`,
                    borderRadius: 8
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 8
                    }}>
                      <Link size={16} color="#8B5CF6" />
                      <span style={{
                        fontSize: 11,
                        color: secondaryText,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        fontWeight: 600
                      }}>
                        Edges
                      </span>
                    </div>
                    <div style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: textColor
                    }}>
                      {data.data.num_edges}
                    </div>
                  </div>
                </div>

                {/* DAG Status */}
                <div style={{
                  padding: 20,
                  background: data.data.is_dag 
                    ? theme === 'dark' ? '#10B98120' : '#10B98110'
                    : theme === 'dark' ? '#EF444420' : '#EF444410',
                  border: `1px solid ${data.data.is_dag ? '#10B981' : '#EF4444'}40`,
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12
                }}>
                  <GitBranch 
                    size={24} 
                    color={data.data.is_dag ? '#10B981' : '#EF4444'} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: textColor,
                      marginBottom: 4
                    }}>
                      {data.data.is_dag ? 'Valid DAG' : 'Not a DAG'}
                    </div>
                    <div style={{
                      fontSize: 12,
                      color: secondaryText
                    }}>
                      {data.data.is_dag 
                        ? 'Your pipeline forms a valid Directed Acyclic Graph'
                        : 'Your pipeline contains cycles or invalid connections'
                      }
                    </div>
                  </div>
                  {data.data.is_dag && (
                    <CheckCircle size={24} color="#10B981" />
                  )}
                </div>

                {/* Additional Info */}
                {!data.data.is_dag && (
                  <div style={{
                    marginTop: 16,
                    padding: 12,
                    background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
                    border: `1px solid ${borderColor}`,
                    borderRadius: 6
                  }}>
                    <div style={{
                      fontSize: 11,
                      color: secondaryText,
                      lineHeight: 1.6
                    }}>
                      <strong>Note:</strong> A valid pipeline should not contain cycles. 
                      Check your connections to ensure data flows in one direction.
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <p style={{
                  margin: 0,
                  color: secondaryText,
                  fontSize: 14,
                  lineHeight: 1.6
                }}>
                  {data.error || 'An error occurred while processing your request.'}
                </p>
                <div style={{
                  marginTop: 16,
                  padding: 12,
                  background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
                  border: `1px solid ${borderColor}`,
                  borderRadius: 6
                }}>
                  <div style={{
                    fontSize: 11,
                    color: secondaryText,
                    lineHeight: 1.6
                  }}>
                    Make sure the backend server is running at http://localhost:8000
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div style={{
            padding: 20,
            borderTop: `1px solid ${borderColor}`,
            display: 'flex',
            justifyContent: 'flex-end'
          }}>
            <button
              onClick={onClose}
              style={{
                padding: '10px 24px',
                background: theme === 'dark' ? '#6366F1' : '#4F46E5',
                color: 'white',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600,
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme === 'dark' ? '#7C3AED' : '#6366F1';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = theme === 'dark' ? '#6366F1' : '#4F46E5';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};