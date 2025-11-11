import React from 'react';

function BodyLayout({ children }) {
  return <div className="min-h-screen h-screen w-full bg-white max-w-md mx-auto">{children}</div>;
}

export default BodyLayout;
