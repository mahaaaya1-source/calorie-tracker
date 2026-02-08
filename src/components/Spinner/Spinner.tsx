import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="text-center my-4">
      <div className="spinner-border" role="status" aria-label="Loading" />
    </div>
  );
};

export default Spinner;
