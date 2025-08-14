import React, { useState } from 'react';
import { Check, Edit3, Trash2, Star, Sparkles } from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  createdAt: Date;
}

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const priorityColors = {
  low: 'from-blue-400 to-cyan-400',
  medium: 'from-yellow-400 to-orange-400',
  high: 'from-pink-400 to-red-400'
};

const priorityBorders = {
  low: 'border-blue-200',
  medium: 'border-yellow-200',
  high: 'border-pink-200'
};

export const TodoCard: React.FC<TodoCardProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(!isEditing);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit();
    }
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div className={`group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 border-2 ${priorityBorders[todo.priority]} ${todo.completed ? 'opacity-75' : ''} animate-slide-in`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${priorityColors[todo.priority]} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
      
      {/* Sparkle effect on hover */}
      <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Sparkles size={16} className="text-yellow-400 animate-pulse" />
      </div>
      
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${priorityColors[todo.priority]} flex-shrink-0 mt-2 animate-pulse`}></div>
          <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleEdit}
              className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-110"
            >
              <Edit3 size={16} className="text-gray-600" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 rounded-lg hover:bg-red-50 transition-all duration-200 hover:scale-110 hover:rotate-12"
            >
              <Trash2 size={16} className="text-red-500" />
            </button>
          </div>
        </div>

        <div className="mb-4">
          {isEditing ? (
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyPress}
              onBlur={handleEdit}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300 resize-none transition-all duration-200 focus:scale-105"
              autoFocus
              rows={3}
            />
          ) : (
            <p className={`text-gray-800 leading-relaxed transition-all duration-300 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
              {todo.text}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${priorityColors[todo.priority]} text-white font-medium hover:scale-105 transition-transform duration-200 cursor-default`}>
            {todo.category}
          </span>
          
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-500 hover:scale-110 ${
              todo.completed
                ? `bg-gradient-to-r ${priorityColors[todo.priority]} border-transparent animate-bounce`
                : `hover:bg-gradient-to-r hover:${priorityColors[todo.priority]} hover:border-transparent border-gray-300 hover:rotate-12`
            }`}
          >
            {todo.completed && <Check size={16} className="text-white animate-scale-in" />}
          </button>
        </div>

        <div className="mt-3 text-xs text-gray-400 hover:text-gray-600 transition-colors duration-200">
          {todo.createdAt.toLocaleDateString()}
        </div>
        
        {/* Completion celebration */}
        {todo.completed && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-2 right-2 animate-ping">
              <Star size={12} className="text-yellow-400" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};