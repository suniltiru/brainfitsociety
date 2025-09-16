import { useDispatch } from 'react-redux';
import { showSnackbar, hideSnackbar } from '../store/uiSlice';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../constants';

type SnackbarType = 'success' | 'error' | 'info';
type MessageType = keyof typeof ERROR_MESSAGES | keyof typeof SUCCESS_MESSAGES | string;

interface ShowSnackbarOptions {
  type?: SnackbarType;
  duration?: number;
}

/**
 * Hook for displaying smooth, clean snackbar messages
 * 
 * Usage:
 * ```tsx
 * const { showMessage, showError, showSuccess, hideMessage } = useAppSnackbar();
 * 
 * // Show error message
 * showError('validation'); // Uses predefined error message
 * showError('Custom error message'); // Custom message
 * 
 * // Show success message
 * showSuccess('login'); // Uses predefined success message
 * 
 * // Show custom message
 * showMessage('Custom info message', { type: 'info' });
 * ```
 */
export const useAppSnackbar = () => {
  const dispatch = useDispatch();

  const showMessage = (
    message: MessageType, 
    options: ShowSnackbarOptions = {}
  ) => {
    const { type = 'info' } = options;
    
    // Check if message is a predefined key
    let finalMessage = message;
    if (typeof message === 'string') {
      if (message in ERROR_MESSAGES) {
        finalMessage = ERROR_MESSAGES[message as keyof typeof ERROR_MESSAGES];
      } else if (message in SUCCESS_MESSAGES) {
        finalMessage = SUCCESS_MESSAGES[message as keyof typeof SUCCESS_MESSAGES];
      }
    }

    dispatch(showSnackbar({
      message: finalMessage,
      type,
    }));
  };

  const showError = (message: MessageType) => {
    showMessage(message, { type: 'error' });
  };

  const showSuccess = (message: MessageType) => {
    showMessage(message, { type: 'success' });
  };

  const showInfo = (message: MessageType) => {
    showMessage(message, { type: 'info' });
  };

  const hideMessage = () => {
    dispatch(hideSnackbar());
  };

  return {
    showMessage,
    showError,
    showSuccess,
    showInfo,
    hideMessage,
  };
};

export default useAppSnackbar;