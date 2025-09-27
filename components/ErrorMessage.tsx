import React from 'react';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-4">
        <div 
            className="bg-red-900/50 border border-red-500 text-red-300 px-6 py-4 rounded-lg text-right max-w-lg w-full" 
            role="alert"
        >
            <strong className="font-bold block mb-2 text-base">تعذر إنشاء المعادلة</strong>
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{message}</p>
        </div>
    </div>
  );
};

export default ErrorMessage;