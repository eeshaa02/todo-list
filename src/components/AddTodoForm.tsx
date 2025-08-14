import React, { useState } from 'react';
import { Plus, Sparkles, Heart } from 'lucide-react';

interface AddTodoFormProps {
  onAdd: (text: string, priority: 'low' | 'medium' | 'high', category: string) => void;
}

const categories = ['Work', 'Personal', 'Health', 'Learning', 'Creative', 'Shopping'];

export const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [category, setCategory] = useState('Personal');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim(), priority, category);
      setText('');
      setIsExpanded(false);
    }
  };

  return (
    <div className="mb-8">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 border-2 border-purple-100 hover:shadow-2xl transition-all duration-300 hover:border-purple-200">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 animate-pulse">
            <Sparkles size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              placeholder="What would you like to accomplish today? ✨"
              className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-300 focus:ring-2 focus:ring-purple-100 transition-all duration-300 resize-none hover:border-purple-200 focus:scale-105"
              rows={isExpanded ? 3 : 1}
            />
          </div>
        </div>

        {isExpanded && (
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex space-x-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-1">
                  <span>Priority</span>
                  <Heart size={12} className="text-pink-400" />
                </label>
                <div className="flex space-x-2">
                  {(['low', 'medium', 'high'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        priority === p
                          ? p === 'low'
                            ? 'bg-gradient-to-r from-blue-400 to-cyan-400 text-white'
                            : p === 'medium'
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white'
                            : 'bg-gradient-to-r from-pink-400 to-red-400 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-300 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:border-purple-200"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <Plus size={20} className="animate-pulse" />
                <span>Add Task</span>
              </button>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all duration-200 hover:scale-105"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};