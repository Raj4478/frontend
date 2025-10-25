// toolbar.js

import { useState } from 'react';
import { DraggableNode } from './draggableNode';
import { nodeConfigs } from './nodes/nodeConfigs';
import { useStore } from './store';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PipelineToolbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState({
    'Input/Output': true,
    'AI Models': true,
    'Data': true,
    'Logic': true,
    'Integration': true,
    'Processing': true
  });
  
  const theme = useStore(state => state.theme);
  const sidebarCollapsed = useStore(state => state.sidebarCollapsed);
  const setSidebarCollapsed = useStore(state => state.setSidebarCollapsed);

  const bgColor = theme === 'dark' ? '#1C2536' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#F3F4F6' : '#111827';
  const secondaryText = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const borderColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const hoverBg = theme === 'dark' ? '#242D3E' : '#F3F4F6';
  const inputBg = theme === 'dark' ? '#0A0E1A' : '#F9FAFB';

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const categories = {};
  Object.entries(nodeConfigs).forEach(([key, config]) => {
    if (!categories[config.category]) {
      categories[config.category] = [];
    }
    categories[config.category].push({ key, ...config });
  });


  const filteredCategories = {};
  Object.entries(categories).forEach(([category, nodes]) => {
    const filtered = nodes.filter(node => 
      node.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (filtered.length > 0) {
      filteredCategories[category] = filtered;
    }
  });

  if (sidebarCollapsed) {
    return (
      <div style={{
        width: 60,
        height: '100%',
        background: bgColor,
        borderRight: `1px solid ${borderColor}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 0'
      }}>
        <button
          onClick={() => setSidebarCollapsed(false)}
          style={{
            background: 'none',
            border: 'none',
            color: textColor,
            cursor: 'pointer',
            padding: 8
          }}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ width: 0, opacity: 0 }}
      animate={{ width: 300, opacity: 1 }}
      exit={{ width: 0, opacity: 0 }}
      style={{
        height: '100%',
        background: bgColor,
        borderRight: `1px solid ${borderColor}`,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
   
      <div style={{
        padding: 16,
        borderBottom: `1px solid ${borderColor}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <h2 style={{ 
          margin: 0, 
          color: textColor,
          fontSize: 18,
          fontWeight: 700
        }}>
          Node Library
        </h2>
        <button
          onClick={() => setSidebarCollapsed(true)}
          style={{
            background: 'none',
            border: 'none',
            color: textColor,
            cursor: 'pointer',
            padding: 4
          }}
        >
          <ChevronDown size={20} style={{ transform: 'rotate(-90deg)' }} />
        </button>
      </div>

     
      <div style={{ padding: 16 }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: inputBg,
          padding: '10px 12px',
          borderRadius: 8,
          border: `1px solid ${borderColor}`
        }}>
          <Search size={16} color={secondaryText} />
          <input
            type="text"
            placeholder="Search nodes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              background: 'none',
              border: 'none',
              outline: 'none',
              color: textColor,
              width: '100%',
              fontSize: 13
            }}
          />
        </div>
      </div>

    
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '0 16px 16px'
      }}>
        {Object.entries(filteredCategories).map(([category, nodes]) => (
          <div key={category} style={{ marginBottom: 16 }}>
          
            <button
              onClick={() => toggleCategory(category)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'none',
                border: 'none',
                padding: '8px 0',
                cursor: 'pointer',
                marginBottom: 8
              }}
            >
              <span style={{
                fontSize: 11,
                color: secondaryText,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: 700
              }}>
                {category}
              </span>
              <motion.div
                animate={{ rotate: expandedCategories[category] ? 0 : -90 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={14} color={secondaryText} />
              </motion.div>
            </button>

            
            <AnimatePresence>
              {expandedCategories[category] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {nodes.map(({ key, label, icon: Icon, color, description }) => (
                    <DraggableNode
                      key={key}
                      type={key}
                      label={label}
                      icon={Icon}
                      color={color}
                      description={description}
                      theme={theme}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div style={{
        padding: 16,
        borderTop: `1px solid ${borderColor}`,
        fontSize: 11,
        color: secondaryText,
        textAlign: 'center'
      }}>
        {Object.values(filteredCategories).flat().length} nodes available
      </div>
    </motion.div>
  );
};