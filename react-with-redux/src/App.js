import React, { useState } from 'react';
import LeaveApplication from './components/LeaveApplication';
import LeaveList from './components/LeaveList';
import HRDashboard from './components/HRDashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('apply');

  const renderContent = () => {
    switch (currentView) {
      case 'apply': return <LeaveApplication />;
      case 'dashboard': return <HRDashboard />;
      case 'list': return <LeaveList />;
      default: return <LeaveApplication />;
    }
  };

  const buttonStyle = (view) => ({
    backgroundColor: currentView === view ? '#61dafb' : '#4a5568',
    color: currentView === view ? '#282c34' : 'white',
    border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', marginRight: '10px'
  });

  return (
    <div className="App">
      <header style={{ backgroundColor: '#282c34', color: 'white', padding: '20px', textAlign: 'center' }}>
        <h1>HR Leave Management System</h1>
        <nav style={{ marginTop: '15px' }}>
          <button onClick={() => setCurrentView('apply')} style={buttonStyle('apply')}>Apply Leave</button>
          <button onClick={() => setCurrentView('dashboard')} style={buttonStyle('dashboard')}>HR Dashboard</button>
          <button onClick={() => setCurrentView('list')} style={buttonStyle('list')}>Leave List</button>
        </nav>
      </header>
      <main style={{ padding: '20px' }}>{renderContent()}</main>
    </div>
  );
}

export default App;
