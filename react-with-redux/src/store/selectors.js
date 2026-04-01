// Selectors (this is the "Selector" part of Redux)

// Basic selectors
export const selectLeaves = (state) => state.leaves.leaves;
export const selectLoading = (state) => state.leaves.loading;
export const selectError = (state) => state.leaves.error;

// Computed selectors
export const selectPendingLeaves = (state) => 
  selectLeaves(state).filter(leave => leave.status === 'pending');

export const selectApprovedLeaves = (state) => 
  selectLeaves(state).filter(leave => leave.status === 'approved');

export const selectRejectedLeaves = (state) => 
  selectLeaves(state).filter(leave => leave.status === 'rejected');

export const selectLeavesByEmployee = (state, employeeId) => 
  selectLeaves(state).filter(leave => leave.employeeId === employeeId);
