// components/TopBar.js
// Top navigation bar with theme toggle and actions

import { useStore } from '../store';
import { Sun, Moon, Save, FolderOpen, Trash2, Download, Upload } from 'lucide-react';
import toast from 'react-hot-toast';

export const TopBar = () => {
  const { theme, setTheme, saveWorkflow, loadWorkflow, clearWorkflow, nodes, edges } = useStore();

  const bgColor = theme === 'dark' ? '#1C2536' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#F3F4F6' : '#111827';
  const borderColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const hoverBg = theme === 'dark' ? '#242D3E' : '#F3F4F6';

  const handleSave = () => {
    if (saveWorkflow()) {
      toast.success('Workflow saved successfully!');
    } else {
      toast.error('Failed to save workflow');
    }
  };

  const handleLoad = () => {
    if (loadWorkflow()) {
      toast.success('Workflow loaded successfully!');
    } else {
      toast.error('No saved workflow found');
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the entire workflow?')) {
      clearWorkflow();
      toast.success('Workflow cleared');
    }
  };

  const handleExport = () => {
    const workflow = { nodes, edges, timestamp: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vectorshift-pipeline-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Workflow exported!');
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const workflow = JSON.parse(event.target.result);
            useStore.setState({
              nodes: workflow.nodes || [],
              edges: workflow.edges || []
            });
            toast.success('Workflow imported!');
          } catch (error) {
            toast.error('Invalid workflow file');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div style={{
      height: 64,
      background: bgColor,
      borderBottom: `1px solid ${borderColor}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      boxShadow: theme === 'dark' 
        ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
        : '0 2px 8px rgba(0, 0, 0, 0.1)'
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          color: 'white',
          fontSize: 18
        }}>
          V
        </div>
        <div>
          <h1 style={{
            margin: 0,
            fontSize: 18,
            fontWeight: 700,
            color: textColor
          }}>
            VectorShift Pipeline Builder
          </h1>
          <p style={{
            margin: 0,
            fontSize: 11,
            color: theme === 'dark' ? '#9CA3AF' : '#6B7280'
          }}>
            Visual AI Workflow Designer
          </p>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button
          onClick={handleSave}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
            color: textColor,
            border: `1px solid ${borderColor}`,
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
          onMouseLeave={(e) => e.currentTarget.style.background = theme === 'dark' ? '#0A0E1A' : '#F9FAFB'}
        >
          <Save size={14} />
          Save
        </button>

        <button
          onClick={handleLoad}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
            color: textColor,
            border: `1px solid ${borderColor}`,
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
          onMouseLeave={(e) => e.currentTarget.style.background = theme === 'dark' ? '#0A0E1A' : '#F9FAFB'}
        >
          <FolderOpen size={14} />
          Load
        </button>

        <button
          onClick={handleExport}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
            color: textColor,
            border: `1px solid ${borderColor}`,
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
          onMouseLeave={(e) => e.currentTarget.style.background = theme === 'dark' ? '#0A0E1A' : '#F9FAFB'}
        >
          <Download size={14} />
          Export
        </button>

        <button
          onClick={handleImport}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
            color: textColor,
            border: `1px solid ${borderColor}`,
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
          onMouseLeave={(e) => e.currentTarget.style.background = theme === 'dark' ? '#0A0E1A' : '#F9FAFB'}
        >
          <Upload size={14} />
          Import
        </button>

        <div style={{ width: 1, height: 24, background: borderColor, margin: '0 4px' }} />

        <button
          onClick={handleClear}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            background: 'none',
            color: '#EF4444',
            border: `1px solid ${borderColor}`,
            borderRadius: 6,
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 600,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#EF444410';
            e.currentTarget.style.borderColor = '#EF4444';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'none';
            e.currentTarget.style.borderColor = borderColor;
          }}
        >
          <Trash2 size={14} />
          Clear
        </button>

        <div style={{ width: 1, height: 24, background: borderColor, margin: '0 4px' }} />

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 36,
            height: 36,
            background: theme === 'dark' ? '#0A0E1A' : '#F9FAFB',
            border: `1px solid ${borderColor}`,
            borderRadius: 6,
            cursor: 'pointer',
            transition: 'all 0.2s',
            color: textColor
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
          onMouseLeave={(e) => e.currentTarget.style.background = theme === 'dark' ? '#0A0E1A' : '#F9FAFB'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
};