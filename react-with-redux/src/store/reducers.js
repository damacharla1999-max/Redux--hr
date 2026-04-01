import { APPLY_LEAVE_START, APPLY_LEAVE_SUCCESS, APPLY_LEAVE_FAILURE, APPROVE_LEAVE_START, APPROVE_LEAVE_SUCCESS, APPROVE_LEAVE_FAILURE, REJECT_LEAVE_START, REJECT_LEAVE_SUCCESS, REJECT_LEAVE_FAILURE, CLEAR_ERROR } from './actionTypes';

const initialState = { leaves: [], loading: false, error: null };

export const leaveReducer = (state = initialState, action) => {
  switch (action.type) {
    case APPLY_LEAVE_START:
    case APPROVE_LEAVE_START:
    case REJECT_LEAVE_START:
      return { ...state, loading: true, error: null };
      
    case APPLY_LEAVE_SUCCESS:
      return { ...state, loading: false, leaves: [...state.leaves, action.payload] };
      
    case APPROVE_LEAVE_SUCCESS:
      return { ...state, loading: false, leaves: state.leaves.map(leave => leave.id === action.payload ? { ...leave, status: 'approved' } : leave) };
      
    case REJECT_LEAVE_SUCCESS:
      return { ...state, loading: false, leaves: state.leaves.map(leave => leave.id === action.payload ? { ...leave, status: 'rejected' } : leave) };
      
    case APPLY_LEAVE_FAILURE:
    case APPROVE_LEAVE_FAILURE:
    case REJECT_LEAVE_FAILURE:
      return { ...state, loading: false, error: action.payload };
      
    case CLEAR_ERROR:
      return { ...state, error: null };
      
    default:
      return state;
  }
};
