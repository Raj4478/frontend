// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { AlertModal } from './components/AlertModal';
import { Play, Loader } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export const SubmitButton = () => {
  const { nodes, edges, theme } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit pipeline');
      }

      const data = await response.json();
      
      setModalData({
        type: 'success',
        title: 'Pipeline Analysis Complete',
        data: data
      });
      setShowModal(true);
      
      toast.success('Pipeline submitted successfully!');
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      
      setModalData({
        type: 'error',
        title: 'Pipeline Submission Failed',
        error: error.message
      });
      setShowModal(true);
      
      toast.error('Failed to submit pipeline');
    } finally {
      setIsLoading(false);
    }
  };

  const bgColor = theme === 'dark' ? '#1C2536' : '#FFFFFF';
  const borderColor = theme === 'dark' ? '#374151' : '#E5E7EB';

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: theme === 'dark' ? '#1C2536' : '#FFFFFF',
            color: theme === 'dark' ? '#F3F4F6' : '#111827',
            border: `1px solid ${borderColor}`
          }
        }}
      />
      
      <div style={{
        height: 64,
        background: bgColor,
        borderTop: `1px solid ${borderColor}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12
      }}>
        <button
          onClick={handleSubmit}
          disabled={isLoading || nodes.length === 0}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 28px',
            background: nodes.length === 0 || isLoading 
              ? '#6B7280' 
              : 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            cursor: nodes.length === 0 || isLoading ? 'not-allowed' : 'pointer',
            fontSize: 14,
            fontWeight: 700,
            boxShadow: nodes.length === 0 || isLoading 
              ? 'none' 
              : '0 4px 12px rgba(99, 102, 241, 0.4)',
            transition: 'all 0.3s ease',
            opacity: nodes.length === 0 || isLoading ? 0.5 : 1
          }}
          onMouseEnter={(e) => {
            if (nodes.length > 0 && !isLoading) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(99, 102, 241, 0.5)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = nodes.length === 0 || isLoading 
              ? 'none' 
              : '0 4px 12px rgba(99, 102, 241, 0.4)';
          }}
        >
          {isLoading ? (
            <>
              <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
              Analyzing...
            </>
          ) : (
            <>
              <Play size={18} />
              Run Pipeline
            </>
          )}
        </button>
        
        <div style={{
          fontSize: 12,
          color: theme === 'dark' ? '#9CA3AF' : '#6B7280'
        }}>
          {nodes.length} nodes • {edges.length} edges
        </div>
      </div>

      {showModal && modalData && (
        <AlertModal
          data={modalData}
          onClose={() => setShowModal(false)}
          theme={theme}
        />
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};