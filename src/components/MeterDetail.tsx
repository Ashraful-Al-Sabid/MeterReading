import { useState, type FC, type FormEvent } from 'react';
import { Plus, History, Calculator, Trash2, ArrowLeft } from 'lucide-react';
import { Meter } from '../types';
import { Modal } from './Modal';
import { motion } from 'motion/react';

interface MeterDetailProps {
  meter: Meter;
  onAddReading: (meterId: string, value: number) => void;
  onDelete: (meterId: string) => void;
  onBack: () => void;
}

export const MeterDetail: FC<MeterDetailProps> = ({ meter, onAddReading, onDelete, onBack }) => {
  const [isReadingModalOpen, setIsReadingModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isCalcModalOpen, setIsCalcModalOpen] = useState(false);
  const [readingInput, setReadingInput] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lastReading = meter.readings[0];
  const readingCount = meter.readings.length;

  const handleAddReading = (e: FormEvent) => {
    e.preventDefault();
    const val = parseFloat(readingInput);
    if (!isNaN(val)) {
      onAddReading(meter.id, val);
      setReadingInput('');
      setIsReadingModalOpen(false);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleHistoryClick = () => {
    if (readingCount < 1) {
      showToast("Please add at least 1 reading to view history.");
      return;
    }
    setIsHistoryModalOpen(true);
  };

  const handleCalculateClick = () => {
    if (readingCount < 2) {
      showToast("Please add at least 2 readings to calculate.");
      return;
    }
    setIsCalcModalOpen(true);
  };

  // Calculation Logic
  const getCalculation = () => {
    if (readingCount < 2) return null;
    const current = meter.readings[0].value;
    const previous = meter.readings[1].value;
    const diff = current - previous;
    const step1 = diff * 10;
    const total = step1 + 50;

    return {
      current,
      previous,
      diff,
      step1,
      total,
      breakdown: `${current} (Current) - ${previous} (Prev) = ${diff}; ${diff} * 10 = ${step1}; ${step1} + 50 = ${total} Total`
    };
  };

  const calculation = getCalculation();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-full z-50 whitespace-nowrap shadow-lg animate-in fade-in slide-in-from-top-2">
          {toastMessage}
        </div>
      )}

      {/* Header / Nav */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-gray-900 leading-tight">{meter.name}</h2>
          </div>
        </div>
        <button 
          onClick={() => onDelete(meter.id)}
          className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full"
          title="Delete Meter"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Status (Action 2: Display Area) */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wider font-medium mb-1">Last Reading</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900">
                {lastReading ? lastReading.value : '--'}
              </span>
              <span className="text-sm text-gray-400">units</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 uppercase tracking-wider font-medium mb-1">Date</p>
            <p className="text-base font-medium text-gray-700">
              {lastReading 
                ? new Date(lastReading.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) 
                : '--'}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-4">
        {/* Action 1: Take Reading (Full Width) */}
        <button
          onClick={() => setIsReadingModalOpen(true)}
          className="w-full flex items-center justify-center p-4 rounded-2xl bg-blue-600 text-white active:scale-95 transition-all hover:bg-blue-700 shadow-sm shadow-blue-200"
        >
          <Plus className="w-6 h-6 mr-2" />
          <span className="text-base font-semibold">Add Reading</span>
        </button>

        {/* Other Actions Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Action 4: Calculate */}
          <button
            onClick={handleCalculateClick}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all active:scale-95 ${
              readingCount >= 2 
                ? 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm' 
                : 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
            }`}
          >
            <Calculator className="w-8 h-8 mb-2" />
            <span className="text-sm font-semibold">Calculate</span>
          </button>

          {/* Action 3: History View */}
          <button
            onClick={handleHistoryClick}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all active:scale-95 ${
              readingCount >= 1
                ? 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm' 
                : 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
            }`}
          >
            <History className="w-8 h-8 mb-2" />
            <span className="text-sm font-semibold">History</span>
          </button>
        </div>
      </div>

      {/* Modals */}
      
      {/* Add Reading Modal */}
      <Modal
        isOpen={isReadingModalOpen}
        onClose={() => setIsReadingModalOpen(false)}
        title="New Reading"
      >
        <form onSubmit={handleAddReading} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reading Value
            </label>
            <input
              type="number"
              step="any"
              autoFocus
              required
              value={readingInput}
              onChange={(e) => setReadingInput(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-lg"
              placeholder="e.g. 1234.5"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
          >
            Save Reading
          </button>
        </form>
      </Modal>

      {/* History Modal */}
      <Modal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        title={`${meter.name} History`}
      >
        <div className="space-y-0 divide-y divide-gray-100">
          {meter.readings.map((reading) => (
            <div key={reading.id} className="py-3 flex justify-between items-center">
              <div>
                <span className="text-lg font-mono font-medium text-gray-900">{reading.value}</span>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">
                  {new Date(reading.timestamp).toLocaleDateString()}
                </div>
                <div className="text-xs text-gray-400">
                  {new Date(reading.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {meter.readings.length === 0 && (
            <p className="text-center text-gray-500 py-4">No readings yet.</p>
          )}
        </div>
      </Modal>

      {/* Calculation Modal */}
      <Modal
        isOpen={isCalcModalOpen}
        onClose={() => setIsCalcModalOpen(false)}
        title="Bill Calculation"
      >
        {calculation ? (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-xl space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Current Reading</span>
                <span className="font-mono font-medium">{calculation.current}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Previous Reading</span>
                <span className="font-mono font-medium">{calculation.previous}</span>
              </div>
              <div className="border-t border-gray-200 my-2 pt-2 flex justify-between text-sm font-semibold">
                <span>Difference</span>
                <span className="font-mono text-blue-600">{calculation.diff}</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">Breakdown</h4>
              <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-900 font-mono leading-relaxed">
                {calculation.breakdown}
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1">Total Amount</p>
              <p className="text-4xl font-bold text-gray-900">{calculation.total}</p>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">Not enough data to calculate.</p>
        )}
      </Modal>
    </motion.div>
  );
}
