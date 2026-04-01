import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectPendingLeaves, selectLoading, selectError } from '../store/selectors';
import { approveLeave, rejectLeave } from '../store/actions';

const HRDashboard = () => {
  const [rejectReason, setRejectReason] = useState('');
  const [showReasonInput, setShowReasonInput] = useState(null);
  const { pendingLeaves, loading, error } = { 
    pendingLeaves: useSelector(selectPendingLeaves), 
    loading: useSelector(selectLoading), 
    error: useSelector(selectError) 
  };
  const dispatch = useDispatch();

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  const handleReject = (leaveId) => {
    if (showReasonInput === leaveId && rejectReason.trim()) {
      dispatch(rejectLeave(leaveId));
      setRejectReason('');
      setShowReasonInput(null);
    } else {
      setShowReasonInput(leaveId);
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>HR Dashboard - Pending Leave Approvals</h3>
      {pendingLeaves.length === 0 ? <p>No pending leave applications.</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Employee</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Type</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Duration</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Reason</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
          </tr></thead>
          <tbody>
            {pendingLeaves.map((leave) => (
              <tr key={leave.id}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.id}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.employeeName}<br /><small>ID: {leave.employeeId}</small></td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.leaveType}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.startDate} to {leave.endDate}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{leave.reason}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                  <button onClick={() => dispatch(approveLeave(leave.id))} style={{ backgroundColor: 'green', color: 'white', marginRight: '5px', padding: '5px 10px', border: 'none', cursor: 'pointer' }}>Approve</button>
                  <button onClick={() => handleReject(leave.id)} style={{ backgroundColor: 'red', color: 'white', marginRight: '5px', padding: '5px 10px', border: 'none', cursor: 'pointer' }}>
                    {showReasonInput === leave.id ? 'Confirm Reject' : 'Reject'}
                  </button>
                </td>
              </tr>
            ))}
            {showReasonInput && (
              <tr>
                <td colSpan="6" style={{ border: '1px solid #ccc', padding: '8px', backgroundColor: '#fff3cd' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <label><strong>Rejection Reason:</strong></label>
                    <input
                      type="text"
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Enter reason for rejection..."
                      style={{ flex: 1, padding: '5px', border: '1px solid #ccc', borderRadius: '3px' }}
                    />
                    <button
                      onClick={() => setShowReasonInput(null)}
                      style={{ backgroundColor: '#6c757d', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer' }}
                    >
                      Cancel
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default HRDashboard;
