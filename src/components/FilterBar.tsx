import React from 'react';
import { Search, Filter, CheckCircle, Circle, Clock } from 'lucide-react';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  priorityFilter: 'all' | 'low' | 'medium' | 'high';
  onPriorityFilterChange: (priority: 'all' | 'low' | 'medium' | 'high') => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm,
  onSearchChange,
  filter,
  onFilterChange,
  priorityFilter,
  onPriorityFilterChange
}) => {
  return (
    <div className="mb-8 space-y-4">
      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 animate-pulse" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search your tasks... 🔍"
          className="w-full pl-12 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-300 focus:ring-2 focus:ring-purple-100 transition-all duration-300 hover:border-purple-200 focus:scale-105"
        />
      </div>

      <div className="flex space-x-4 overflow-x-auto">
        <div className="flex space-x-2">
          <button
            onClick={() => onFilterChange('all')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${
              filter === 'all'
                ? 'bg-purple-100 text-purple-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Filter size={16} className="animate-pulse" />
            <span>All</span>
          </button>
          <button
            onClick={() => onFilterChange('active')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${
              filter === 'active'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Circle size={16} className="animate-pulse" />
            <span>Active</span>
          </button>
          <button
            onClick={() => onFilterChange('completed')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${
              filter === 'completed'
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <CheckCircle size={16} className="animate-pulse" />
            <span>Completed</span>
          </button>
        </div>

        <div className="w-px bg-gray-300 mx-2"></div>

        <div className="flex space-x-2">
          {(['all', 'low', 'medium', 'high'] as const).map((p) => (
            <button
              key={p}
              onClick={() => onPriorityFilterChange(p)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                priorityFilter === p
                  ? p === 'all'
                    ? 'bg-gray-200 text-gray-800'
                    : p === 'low'
                    ? 'bg-gradient-to-r from-blue-400 to-cyan-400 text-white'
                    : p === 'medium'
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white'
                    : 'bg-gradient-to-r from-pink-400 to-red-400 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {p === 'all' ? 'All Priorities' : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};