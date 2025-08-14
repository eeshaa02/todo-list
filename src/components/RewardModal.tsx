import React, { useEffect, useState } from 'react';
import { Trophy, Star, Heart, Sparkles, Gift, Crown } from 'lucide-react';

interface RewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  completedCount: number;
}

const rewards = [
  {
    title: "Task Ninja! 🥷",
    message: "You've mastered the art of productivity!",
    icon: Crown,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Productivity Champion! 🏆",
    message: "All tasks conquered! You're unstoppable!",
    icon: Trophy,
    color: "from-yellow-400 to-orange-500"
  },
  {
    title: "Goal Crusher! 💪",
    message: "Nothing can stop you when you set your mind to it!",
    icon: Star,
    color: "from-green-400 to-blue-500"
  },
  {
    title: "Achievement Unlocked! 🎯",
    message: "You've earned yourself a well-deserved break!",
    icon: Gift,
    color: "from-pink-400 to-red-500"
  }
];

export const RewardModal: React.FC<RewardModalProps> = ({ isOpen, onClose, completedCount }) => {
  const [currentReward, setCurrentReward] = useState(0);
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCurrentReward(Math.floor(Math.random() * rewards.length));
      setShowFireworks(true);
      
      // Auto close after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const reward = rewards[currentReward];
  const RewardIcon = reward.icon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
      {/* Fireworks background */}
      {showFireworks && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-firework"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                fontSize: `${Math.random() * 20 + 15}px`
              }}
            >
              {['🎆', '✨', '🌟', '💫', '🎉', '🎊'][Math.floor(Math.random() * 6)]}
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-3xl p-8 max-w-md mx-4 text-center animate-bounce-in shadow-2xl border-4 border-yellow-300">
        {/* Floating hearts around the modal */}
        <div className="absolute -top-4 -left-4 animate-float">
          <Heart size={24} className="text-pink-400 fill-current" />
        </div>
        <div className="absolute -top-4 -right-4 animate-float-delayed">
          <Heart size={20} className="text-red-400 fill-current" />
        </div>
        <div className="absolute -bottom-4 -left-4 animate-float-slow">
          <Heart size={18} className="text-purple-400 fill-current" />
        </div>
        <div className="absolute -bottom-4 -right-4 animate-float">
          <Heart size={22} className="text-pink-500 fill-current" />
        </div>

        {/* Main reward content */}
        <div className={`w-20 h-20 bg-gradient-to-r ${reward.color} rounded-full flex items-center justify-center mx-auto mb-6 animate-spin-slow`}>
          <RewardIcon size={40} className="text-white" />
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-4 animate-pulse">
          {reward.title}
        </h2>

        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
          {reward.message}
        </p>

        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-4 mb-6">
          <div className="flex items-center justify-center space-x-2 text-2xl font-bold text-orange-600">
            <Trophy className="animate-bounce" />
            <span>{completedCount} Tasks Completed!</span>
            <Trophy className="animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
        </div>

        {/* Motivational quotes */}
        <div className="text-sm text-gray-500 italic mb-6">
          "Success is the sum of small efforts repeated day in and day out." 💪
        </div>

        <button
          onClick={onClose}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
        >
          Keep Going! 🚀
        </button>

        {/* Sparkles decoration */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
          <Sparkles size={16} className="text-yellow-400 animate-pulse" />
        </div>
      </div>
    </div>
  );
};