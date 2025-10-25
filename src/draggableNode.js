// draggableNode.js

import { motion } from 'framer-motion';

export const DraggableNode = ({ type, label, icon: Icon, color, description, theme }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const bgColor = theme === 'dark' ? '#0A0E1A' : '#F9FAFB';
  const hoverBg = theme === 'dark' ? '#242D3E' : '#F3F4F6';
  const textColor = theme === 'dark' ? '#F3F4F6' : '#111827';
  const secondaryText = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const borderColor = theme === 'dark' ? '#374151' : '#E5E7EB';

  return (
    <motion.div
      whileHover={{ scale: 1.02, x: 4 }}
      whileTap={{ scale: 0.98 }}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      style={{
        padding: 12,
        background: bgColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 8,
        marginBottom: 8,
        cursor: 'grab',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 10,
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden'
      }}
      draggable
    >
      {/* Icon */}
      <div style={{
        width: 36,
        height: 36,
        borderRadius: 8,
        background: `${color}20`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        border: `1px solid ${color}40`
      }}>
        <Icon size={18} color={color} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ 
          color: textColor,
          fontSize: 13,
          fontWeight: 600,
          marginBottom: 2
        }}>
          {label}
        </div>
        {description && (
          <div style={{
            color: secondaryText,
            fontSize: 10,
            lineHeight: 1.4,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {description}
          </div>
        )}
      </div>

      {/* Drag Indicator */}
      <div style={{
        position: 'absolute',
        right: 8,
        top: '50%',
        transform: 'translateY(-50%)',
        color: secondaryText,
        opacity: 0.3,
        fontSize: 16,
        fontWeight: 700
      }}>
        ⋮⋮
      </div>
    </motion.div>
  );
};