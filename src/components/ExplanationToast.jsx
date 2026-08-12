import { CheckCircle, XCircle } from 'lucide-react';

export default function ExplanationToast({ correct, explanation, onClose }) {
  return (
    <div className="fixed bottom-40 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4">
      <div className={`p-4 rounded-lg border shadow-lg ${
        correct 
          ? 'bg-neon/10 border-neon text-neon' 
          : 'bg-danger/10 border-danger text-danger'
      }`}>
        <div className="flex items-start gap-3">
          {correct ? (
            <CheckCircle className="w-6 h-6 flex-shrink-0" />
          ) : (
            <XCircle className="w-6 h-6 flex-shrink-0" />
          )}
          <div className="flex-1">
            <div className="font-bold mb-1">
              {correct ? 'CORRECT RESPONSE' : 'INCORRECT RESPONSE'}
            </div>
            <div className="text-sm opacity-90">{explanation}</div>
          </div>
          <button onClick={onClose} className="opacity-50 hover:opacity-100">
            <XCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
