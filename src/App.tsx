/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import type { FormEvent } from 'react';
import { Plus, Zap } from 'lucide-react';
import { useMeterStore } from './hooks/useMeterStore';
import { MeterCard } from './components/MeterCard';
import { MeterDetail } from './components/MeterDetail';
import { Modal } from './components/Modal';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { meters, addMeter, deleteMeter, addReading } = useMeterStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newMeterName, setNewMeterName] = useState('');
  const [selectedMeterId, setSelectedMeterId] = useState<string | null>(null);

  const handleAddMeter = (e: FormEvent) => {
    e.preventDefault();
    if (newMeterName.trim()) {
      addMeter(newMeterName.trim());
      setNewMeterName('');
      setIsAddModalOpen(false);
    }
  };

  const selectedMeter = meters.find(m => m.id === selectedMeterId);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Meter Tracker</h1>
          </div>
          {!selectedMeterId && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <Plus className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-4 space-y-4">
        <AnimatePresence mode="wait">
          {selectedMeter ? (
            <MeterDetail 
              key="detail"
              meter={selectedMeter}
              onAddReading={addReading}
              onDelete={(id) => {
                deleteMeter(id);
                setSelectedMeterId(null);
              }}
              onBack={() => setSelectedMeterId(null)}
            />
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {meters.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-gray-400" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">No meters yet</h2>
                  <p className="text-gray-500 mb-6">Add your first utility meter to start tracking readings and calculating costs.</p>
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors active:scale-95"
                  >
                    <Plus className="w-5 h-5" />
                    Add Meter
                  </button>
                </div>
              ) : (
                <div className="grid gap-4">
                  {meters.map((meter) => (
                    <MeterCard
                      key={meter.id}
                      meter={meter}
                      onClick={() => setSelectedMeterId(meter.id)}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Add Meter Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Meter"
      >
        <form onSubmit={handleAddMeter} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Meter Name
            </label>
            <input
              type="text"
              autoFocus
              required
              value={newMeterName}
              onChange={(e) => setNewMeterName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g. Home Electricity, Gas, Water"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
          >
            Create Meter
          </button>
        </form>
      </Modal>
    </div>
  );
}

