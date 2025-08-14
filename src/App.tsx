import React, { useState, useMemo } from 'react';
import { TodoCard } from './components/TodoCard';
import { AddTodoForm } from './components/AddTodoForm';
import { FilterBar } from './components/FilterBar';
import { StatsCard } from './components/StatsCard';
import { RewardModal } from './components/RewardModal';
import { ListTodo, Sparkles, Heart } from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  createdAt: Date;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: '1',
      text: 'Create a beautiful portfolio website with modern animations',
      completed: false,
      priority: 'high',
      category: 'Work',
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      text: 'Read "The Design of Everyday Things" to improve UX skills',
      completed: false,
      priority: 'medium',
      category: 'Learning',
      createdAt: new Date('2024-01-16')
    },
    {
      id: '3',
      text: 'Plan weekend hiking trip to the mountains',
      completed: true,
      priority: 'low',
      category: 'Personal',
      createdAt: new Date('2024-01-14')
    },
    {
      id: '4',
      text: 'Design mobile app mockups for client presentation',
      completed: false,
      priority: 'high',
      category: 'Work',
      createdAt: new Date('2024-01-17')
    },
    {
      id: '5',
      text: 'Buy organic groceries and meal prep for the week',
      completed: false,
      priority: 'medium',
      category: 'Health',
      createdAt: new Date('2024-01-18')
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [showReward, setShowReward] = useState(false);
  const [lastCompletedCount, setLastCompletedCount] = useState(0);

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           todo.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filter === 'all' || 
                           (filter === 'active' && !todo.completed) ||
                           (filter === 'completed' && todo.completed);
      const matchesPriority = priorityFilter === 'all' || todo.priority === priorityFilter;
      
      return matchesSearch && matchesFilter && matchesPriority;
    });
  }, [todos, searchTerm, filter, priorityFilter]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    
    // Check if we just completed all tasks
    if (total > 0 && completed === total && completed > lastCompletedCount) {
      setTimeout(() => setShowReward(true), 500); // Small delay for better UX
    }
    
    return { total, completed, active };
  }, [todos, lastCompletedCount]);

  const addTodo = (text: string, priority: 'low' | 'medium' | 'high', category: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      category,
      createdAt: new Date()
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
    
    // Update last completed count for reward detection
    const newCompleted = todos.filter(todo => todo.id === id ? !todo.completed : todo.completed).length;
    setLastCompletedCount(newCompleted);
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, text } : todo
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full opacity-30 animate-bounce" style={{ animationDelay: '1s', animationDuration: '3s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full opacity-25 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-green-200 to-emerald-200 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4s' }}></div>
        
        {/* Floating hearts */}
        <div className="absolute top-1/4 left-1/2 animate-float">
          <Heart size={16} className="text-pink-300 opacity-40" />
        </div>
        <div className="absolute top-3/4 left-1/4 animate-float-delayed">
          <Heart size={12} className="text-purple-300 opacity-30" />
        </div>
        <div className="absolute top-1/2 right-1/4 animate-float-slow">
          <Heart size={14} className="text-red-300 opacity-35" />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center animate-wiggle hover:animate-spin transition-all duration-300">
              <ListTodo size={24} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
              TaskFlow
            </h1>
            <div className="animate-bounce">
              <Sparkles size={20} className="text-yellow-400" />
            </div>
          </div>
          <p className="text-gray-600 text-lg animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Organize your life with beautiful, intuitive task management ✨
          </p>
        </div>

        {/* Stats */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <StatsCard 
            totalTasks={stats.total}
            completedTasks={stats.completed}
            activeTasks={stats.active}
          />
        </div>

        {/* Add Todo Form */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <AddTodoForm onAdd={addTodo} />
        </div>

        {/* Filter Bar */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filter={filter}
            onFilterChange={setFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
          />
        </div>

        {/* Todo Grid */}
        {filteredTodos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            {filteredTodos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            <div className="w-16 h-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Sparkles size={32} className="text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No tasks found 🤔</h3>
            <p className="text-gray-500">
              {searchTerm || filter !== 'all' || priorityFilter !== 'all' 
                ? 'Try adjusting your filters or search term 🔍'
                : 'Create your first task to get started! 🚀'}
            </p>
          </div>
        )}
        
        {/* Celebration confetti when all tasks are completed */}
        {stats.total > 0 && stats.completed === stats.total && (
          <div className="fixed inset-0 pointer-events-none z-50">
            <div className="absolute top-1/4 left-1/4 animate-confetti">🎉</div>
            <div className="absolute top-1/3 right-1/4 animate-confetti-delayed">🎊</div>
            <div className="absolute top-1/2 left-1/2 animate-confetti-slow">✨</div>
            <div className="absolute top-2/3 right-1/3 animate-confetti">🌟</div>
            <div className="absolute top-1/4 right-1/2 animate-confetti-delayed">🎈</div>
          </div>
        )}
        
        {/* Reward Modal */}
        <RewardModal 
          isOpen={showReward}
          onClose={() => setShowReward(false)}
          completedCount={stats.completed}
        />
      </div>
    </div>
  );
}

export default App;