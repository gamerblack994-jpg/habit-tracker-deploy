import React from 'react';
// Импортируем motion из framer-motion для анимации кнопки при наведении и клике
import { motion } from 'framer-motion';

// Сохраняем все параметры кнопки из твоего проекта (включая className и иконку)
interface HabitButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
  icon?: React.ReactNode;
}

const HabitButton: React.FC<HabitButtonProps> = ({ text, onClick, className, icon }) => {
  return (
    // Заменяем <button> на <motion.button>, чтобы подключить плавную физику нажатий
    <motion.button
      onClick={onClick}
      className={className}
      // Увеличение кнопки на 5% при наведении курсора
      whileHover={{ scale: 1.05 }}
      // Лёгкое сжатие кнопки на 5% в момент клика (эффект физического нажатия)
      whileTap={{ scale: 0.95 }}
    >
      {/* Если иконка передана — отображаем её перед текстом */}
      {icon && <span>{icon}</span>}
      <span>{text}</span>
    </motion.button>
  );
};

export default HabitButton;