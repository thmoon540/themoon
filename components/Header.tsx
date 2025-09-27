import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg py-4 px-4 md:px-8 text-center border-b border-gray-700">
      <h1 className="text-3xl font-bold text-green-400">
        مولد معادلات إكسل
      </h1>
      <p className="text-gray-400 mt-1">
        صف هدفك، واحصل على المعادلة فوراً.
      </p>
    </header>
  );
};

export default Header;