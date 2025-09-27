import React, { useState, useCallback } from 'react';
import { generateFormula } from './services/geminiService';
import Header from './components/Header';
import CodeInput from './components/CodeInput';
import FeedbackDisplay from './components/FeedbackDisplay';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [formula, setFormula] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('الرجاء وصف ما تريد حسابه.');
      return;
    }

    setIsLoading(true);
    setError('');
    setFormula('');

    try {
      const result = await generateFormula(prompt);
      setFormula(result);
    } catch (err) {
      // Display the error message from the service directly for a cleaner UI.
      const errorMessage = err instanceof Error ? err.message : 'حدث خطأ غير معروف.';
      setError(errorMessage);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);
  
  const handleClear = useCallback(() => {
    setPrompt('');
    setFormula('');
    setError('');
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
          <CodeInput
            code={prompt}
            setCode={setPrompt}
            onReview={handleGenerate}
            onClear={handleClear}
            isLoading={isLoading}
          />
          <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col h-[70vh] md:h-auto">
            <h2 className="text-xl font-bold mb-4 text-green-400">المعادلة التي تم إنشاؤها</h2>
            <div className="relative flex-grow overflow-y-auto">
              {isLoading && <Loader />}
              {error && <ErrorMessage message={error} />}
              {!isLoading && !error && <FeedbackDisplay feedback={formula} />}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;