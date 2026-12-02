// Импортируем библиотеку React для создания компонента
import React from 'react';
// Импортируем объект motion из framer-motion для создания анимированных HTML-тегов
import { motion } from 'framer-motion';
// Подключаем модуль стилей для шапки сайта
import styles from './Header.module.scss';

// Объявляем функциональный компонент шапки сайта Header
const Header: React.FC = () => {
  return (
    // Используем анимированный тег <motion.header> вместо обычного <header> и привязываем класс
    <motion.header
      className={styles.header}
      // Начальное состояние (до начала анимации): прозрачность 0 и сдвиг вверх на 50px
      initial={{ opacity: 0, y: -50 }}
      // Конечное состояние: полная видимость (opacity: 1) и возврат на исходную позицию (y: 0)
      animate={{ opacity: 1, y: 0 }}
      // Длительность плавного перехода — 0.5 секунды
      transition={{ duration: 0.5 }}
    >
      {/* Анимированный заголовок первого уровня <motion.h1> со стилем плашки */}
      <motion.h1
        className={styles.title}
        // Начальный масштаб текста — 50% от нормального размера
        initial={{ scale: 0.5 }}
        // Конечный масштаб — 100% (полный размер)
        animate={{ scale: 1 }}
        // Длительность анимации увеличения — 0.5 секунды
        transition={{ duration: 0.5 }}
      >
        Habit Tracker
      </motion.h1>
    </motion.header>
  );
};

// Экспортируем компонент, чтобы его можно было подключать на страницах (например, в HabitsPage)
export default Header;