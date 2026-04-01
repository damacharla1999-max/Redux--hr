import { APPLY_LEAVE_START, APPLY_LEAVE_SUCCESS, APPLY_LEAVE_FAILURE, APPROVE_LEAVE_START, APPROVE_LEAVE_SUCCESS, APPROVE_LEAVE_FAILURE, REJECT_LEAVE_START, REJECT_LEAVE_SUCCESS, REJECT_LEAVE_FAILURE, CLEAR_ERROR } from './actionTypes';

export const applyLeaveStart = () => ({ type: APPLY_LEAVE_START });
export const applyLeaveSuccess = (leave) => ({ type: APPLY_LEAVE_SUCCESS, payload: leave });
export const applyLeaveFailure = (error) => ({ type: APPLY_LEAVE_FAILURE, payload: error });
export const approveLeaveStart = () => ({ type: APPROVE_LEAVE_START });
export const approveLeaveSuccess = (leaveId) => ({ type: APPROVE_LEAVE_SUCCESS, payload: leaveId });
export const approveLeaveFailure = (error) => ({ type: APPROVE_LEAVE_FAILURE, payload: error });
export const rejectLeaveStart = () => ({ type: REJECT_LEAVE_START });
export const rejectLeaveSuccess = (leaveId) => ({ type: REJECT_LEAVE_SUCCESS, payload: leaveId });
export const rejectLeaveFailure = (error) => ({ type: REJECT_LEAVE_FAILURE, payload: error });
export const clearError = () => ({ type: CLEAR_ERROR });

export const applyLeave = (leaveData) => (dispatch) => {
  dispatch(applyLeaveStart());
  setTimeout(() => {
    const newLeave = { ...leaveData, id: Date.now().toString(), status: 'pending', appliedDate: new Date().toISOString() };
    try { dispatch(applyLeaveSuccess(newLeave)); } catch (error) { dispatch(applyLeaveFailure('Failed to apply for leave')); }
  }, 1000);
};

export const approveLeave = (leaveId) => (dispatch) => {
  dispatch(approveLeaveStart());
  setTimeout(() => { try { dispatch(approveLeaveSuccess(leaveId)); } catch (error) { dispatch(approveLeaveFailure('Failed to approve leave')); } }, 500);
};

export const rejectLeave = (leaveId) => (dispatch) => {
  dispatch(rejectLeaveStart());
  setTimeout(() => { try { dispatch(rejectLeaveSuccess(leaveId)); } catch (error) { dispatch(rejectLeaveFailure('Failed to reject leave')); } }, 500);
};
