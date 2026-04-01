import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { applyLeave } from '../store/actions';

const LeaveApplication = () => {
  const [formData, setFormData] = useState({ employeeName: '', employeeId: '', leaveType: 'sick', startDate: '', endDate: '', reason: '' });
  const dispatch = useDispatch();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(applyLeave(formData));
    setFormData({ employeeName: '', employeeId: '', leaveType: 'sick', startDate: '', endDate: '', reason: '' });
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h3>Apply for Leave</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}><label>Employee Name: </label><input type="text" name="employeeName" value={formData.employeeName} onChange={handleChange} required /></div>
        <div style={{ marginBottom: '10px' }}><label>Employee ID: </label><input type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} required /></div>
        <div style={{ marginBottom: '10px' }}><label>Leave Type: </label><select name="leaveType" value={formData.leaveType} onChange={handleChange}><option value="sick">Sick Leave</option><option value="casual">Casual Leave</option><option value="annual">Annual Leave</option></select></div>
        <div style={{ marginBottom: '10px' }}><label>Start Date: </label><input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required /></div>
        <div style={{ marginBottom: '10px' }}><label>End Date: </label><input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required /></div>
        <div style={{ marginBottom: '10px' }}><label>Reason: </label><textarea name="reason" value={formData.reason} onChange={handleChange} required /></div>
        <button type="submit">Apply for Leave</button>
      </form>
    </div>
  );
};

export default LeaveApplication;
