import React from 'react';
import SparklesIcon from './icons/SparklesIcon';
import XCircleIcon from './icons/XCircleIcon';

interface CodeInputProps {
  code: string;
  setCode: (code: string) => void;
  onReview: () => void;
  onClear: () => void;
  isLoading: boolean;
}

const examples = [
  "مجموع العمود A من الصف 1 إلى 20",
  "إذا كانت الخلية B2 أكبر من 50، أظهر 'ناجح'، وإلا أظهر 'راسب'",
  "متوسط الخلايا من C1 إلى C10 حيث القيمة لا تساوي 0",
  "ابحث عن القيمة في العمود B التي تطابق 'المنتج أ' في العمود A",
];


const CodeInput: React.FC<CodeInputProps> = ({
  code,
  setCode,
  onReview,
  onClear,
  isLoading,
}) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col h-[70vh] md:h-auto">
      <div className="flex flex-col flex-grow">
        <label htmlFor="prompt-input" className="text-xl font-bold mb-4 text-green-400">
          هدفك
        </label>
        <textarea
          id="prompt-input"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="صف العملية الحسابية أو النتيجة التي تحتاجها..."
          className="flex-grow w-full p-4 bg-gray-900/50 border border-gray-700 rounded-md resize-none text-sm text-gray-200 focus:ring-2 focus:ring-green-500 focus:outline-none"
        />
        <div className="mt-4">
            <p className="text-sm text-gray-400 mb-2">أو جرب أحد الأمثلة:</p>
            <div className="flex flex-wrap gap-2">
                {examples.map((example, index) => (
                    <button 
                        key={index}
                        onClick={() => setCode(example)}
                        className="bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs px-3 py-1.5 rounded-full transition-colors duration-200 text-left"
                    >
                        {example}
                    </button>
                ))}
            </div>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <button
          onClick={onReview}
          disabled={isLoading}
          className="flex-grow flex items-center justify-center bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
        >
          <SparklesIcon />
          <span className="mr-2">{isLoading ? 'جاري الإنشاء...' : 'إنشاء المعادلة'}</span>
        </button>
        <button
          type="button"
          onClick={onClear}
          disabled={isLoading}
          className="flex-shrink-0 flex items-center justify-center bg-gray-600 hover:bg-gray-700 disabled:bg-gray-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
          aria-label="مسح الإدخال"
        >
          <XCircleIcon />
          <span className="mr-2">مسح</span>
        </button>
      </div>
    </div>
  );
};

export default CodeInput;