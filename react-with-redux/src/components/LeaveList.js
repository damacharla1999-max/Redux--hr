import React from 'react';
import { useSelector } from 'react-redux';
import { selectLeaves, selectLoading, selectError } from '../store/selectors';

const LeaveList = () => {
  const { leaves, loading, error } = { leaves: useSelector(selectLeaves), loading: useSelector(selectLoading), error: useSelector(selectError) };

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>All Leave Applications</h3>
      {leaves.length === 0 ? <p>No leave applications found.</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Employee</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Type</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Start Date</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>End Date</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Status</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Applied Date</th>
          </tr></thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.id}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.employeeName}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.leaveType}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.startDate}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.endDate}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px', color: leave.status === 'approved' ? 'green' : leave.status === 'rejected' ? 'red' : 'orange' }}>{leave.status.toUpperCase()}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{new Date(leave.appliedDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LeaveList;
