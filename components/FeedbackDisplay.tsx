import React, { useState, useEffect } from 'react';

interface FeedbackDisplayProps {
  feedback: string;
}

const ClipboardIcon = ({ className }: { className: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 0 1-2.25 2.25h-1.5a2.25 2.25 0 0 1-2.25-2.25v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
  </svg>
);

const CheckIcon = ({ className }: { className: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
  </svg>
);


const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedback }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => setIsCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);
  
  const handleCopy = () => {
    if (feedback && !isCopied) {
      navigator.clipboard.writeText(feedback);
      setIsCopied(true);
    }
  };

  if (!feedback) {
    return (
      <div className="text-center text-gray-400 p-8 flex flex-col items-center justify-center h-full">
        <div className="w-16 h-16 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-gray-600">
               <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6-2.292m0 0v14.25" />
            </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-300">تظهر معادلتك هنا</h3>
        <p className="mt-2 max-w-md">
          أخبرنا بما تريد القيام به في المربع على اليمين، وسنقوم بإنشاء معادلة إكسل لك.
        </p>
      </div>
    );
  }

  return (
    <div className="relative p-4 bg-gray-900/50 rounded-md h-full flex items-center justify-center">
        <pre className="whitespace-pre-wrap text-green-300 font-mono text-lg p-4 w-full text-left" dir="ltr">
            <code>{feedback}</code>
        </pre>
        <div className="absolute top-3 left-3 flex items-center gap-2">
            <button
                onClick={handleCopy}
                disabled={isCopied}
                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:cursor-default"
                aria-label="نسخ المعادلة"
            >
                <div className="relative w-5 h-5">
                    <ClipboardIcon className={`w-full h-full text-gray-300 absolute inset-0 transition-all duration-300 ease-in-out ${isCopied ? 'opacity-0 transform scale-50' : 'opacity-100 transform scale-100'}`} />
                    <CheckIcon className={`w-full h-full text-green-400 absolute inset-0 transition-all duration-300 ease-in-out ${isCopied ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-50'}`} />
                </div>
            </button>
            <div 
                aria-live="polite" 
                className={`transition-opacity duration-300 text-sm text-green-400 font-semibold ${isCopied ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
                تم النسخ!
            </div>
        </div>
        <p
          className="absolute bottom-2 right-4 text-gray-400/50 select-none pointer-events-none"
          style={{ fontFamily: "'Freestyle Script', cursive", fontSize: '50px', fontWeight: 'bold' }}
        >
          ahmed alhazmi
        </p>
    </div>
  );
};

export default FeedbackDisplay;