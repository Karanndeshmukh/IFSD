import React from 'react';

const ErrorMessage = ({ message }) => (
  <div style={{
    padding: '10px 15px',
    backgroundColor: '#ffebee',
    color: '#c62828',
    border: '1px solid #ef9a9a',
    borderRadius: '4px',
    margin: '10px 0'
  }}>
    {message}
  </div>
);

export default ErrorMessage;