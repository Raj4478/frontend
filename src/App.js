// App.js

import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { TopBar } from './components/TopBar';
import { useStore } from './store';

function App() {
  const theme = useStore(state => state.theme);
  
  const bgColor = theme === 'dark' ? '#0A0E1A' : '#F9FAFB';

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: bgColor,
      overflow: 'hidden'
    }}>
      <TopBar />
      <div style={{ 
        display: 'flex', 
        flex: 1,
        overflow: 'hidden'
      }}>
        <PipelineToolbar />
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          <PipelineUI />
          <SubmitButton />
        </div>
      </div>
    </div>
  );
}

export default App;