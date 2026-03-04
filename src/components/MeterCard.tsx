import { type FC } from 'react';
import { ChevronRight, Zap } from 'lucide-react';
import { Meter } from '../types';
import { motion } from 'motion/react';

interface MeterCardProps {
  meter: Meter;
  onClick: () => void;
}

export const MeterCard: FC<MeterCardProps> = ({ meter, onClick }) => {
  const lastReading = meter.readings[0];

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 cursor-pointer flex items-center justify-between group"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
          <Zap className="w-6 h-6 fill-current" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{meter.name}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Last: {lastReading ? lastReading.value : '--'}</span>
            {lastReading && (
              <>
                <span className="w-1 h-1 bg-gray-300 rounded-full" />
                <span>{new Date(lastReading.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
              </>
            )}
          </div>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
    </motion.div>
  );
}
