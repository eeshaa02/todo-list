import React from 'react';
import { CheckCircle, Clock, TrendingUp, Target } from 'lucide-react';

interface StatsCardProps {
  totalTasks: number;
  completedTasks: number;
  activeTasks: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({ totalTasks, completedTasks, activeTasks }) => {
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-6 rounded-2xl text-white hover:scale-105 transition-all duration-300 hover:shadow-xl cursor-default">
        <div className="flex items-center justify-between mb-2">
          <Target size={24} className="animate-pulse" />
          <span className="text-2xl font-bold animate-bounce">{totalTasks}</span>
        </div>
        <p className="text-blue-100 font-medium">Total Tasks 📋</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-6 rounded-2xl text-white hover:scale-105 transition-all duration-300 hover:shadow-xl cursor-default">
        <div className="flex items-center justify-between mb-2">
          <CheckCircle size={24} className="animate-pulse" />
          <span className="text-2xl font-bold animate-bounce" style={{ animationDelay: '0.1s' }}>{completedTasks}</span>
        </div>
        <p className="text-green-100 font-medium">Completed ✅</p>
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-yellow-500 p-6 rounded-2xl text-white hover:scale-105 transition-all duration-300 hover:shadow-xl cursor-default">
        <div className="flex items-center justify-between mb-2">
          <Clock size={24} className="animate-pulse" />
          <span className="text-2xl font-bold animate-bounce" style={{ animationDelay: '0.2s' }}>{activeTasks}</span>
        </div>
        <p className="text-orange-100 font-medium">Active ⏰</p>
      </div>

      <div className={`bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-2xl text-white hover:scale-105 transition-all duration-300 hover:shadow-xl cursor-default ${completionRate === 100 && totalTasks > 0 ? 'animate-pulse' : ''}`}>
        <div className="flex items-center justify-between mb-2">
          <TrendingUp size={24} className="animate-pulse" />
          <span className="text-2xl font-bold animate-bounce" style={{ animationDelay: '0.3s' }}>{completionRate}%</span>
        </div>
        <p className="text-purple-100 font-medium">
          Progress {completionRate === 100 && totalTasks > 0 ? '🎉' : '📈'}
        </p>
      </div>
    </div>
  );
};