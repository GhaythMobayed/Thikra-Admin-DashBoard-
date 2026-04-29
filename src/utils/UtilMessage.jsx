import { message } from 'antd';
import React, { createContext, useContext } from 'react';

// Create a context for the message API
const MessageContext = createContext();

// Custom hook to use the message API
export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessage must be used within a MessageProvider');
  }
  return context;
};

// Message provider component
export const MessageProvider = ({ children }) => {
  const [messageApi, contextHolder] = message.useMessage();

  const showSuccess = (content = 'This is a success message') => {
    messageApi.open({
      type: 'success',
      content: content,
    });
  };

  const showError = (content = 'This is an error message') => {
    messageApi.open({
      type: 'error',
      content: content,
    });
  };

  const showWarning = (content = 'This is a warning message') => {
    messageApi.open({
      type: 'warning',
      content: content,
    });
  };

  const value = {
    showSuccess,
    showError,
    showWarning,
    messageApi
  };

  return (
    <MessageContext.Provider value={value}>
      {contextHolder}
      {children}
    </MessageContext.Provider>
  );
};

// Legacy component for backward compatibility
const UtilMessage = () => {
  return null; // This component is no longer needed
};

export default UtilMessage;