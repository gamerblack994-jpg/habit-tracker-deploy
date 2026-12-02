import React from 'react';
// NavLink — компонент из react-router-dom для перехода между страницами без перезагрузки сайта
import { NavLink } from 'react-router-dom';
// motion — компонент из библиотеки framer-motion для создания плавных анимаций
import { motion } from 'framer-motion';
// Подключаем изолированные стили (CSS-модуль) специально для главной страницы
import styles from './HomePage.module.scss';

// Компонент главной (приветственной) страницы
const HomePage: React.FC = () => {
  return (
    // Главный контейнер страницы с градиентным фоном и центрированием контента
    <div className={styles.homePage}>
      
      {/* Анимированный логотип: плавно увеличивается из нуля и проявляется */}
      <motion.img
        src="/images/logo.png"
        alt="Логотип Habit Tracker"
        className={styles.logo}
        initial={{ scale: 0, opacity: 0 }}     // Начальное состояние (скрыт и уменьшен)
        animate={{ scale: 1, opacity: 1 }}     // Конечное состояние (полный размер и видимость)
        transition={{ duration: 0.6, ease: 'easeOut' }} // Длительность 0.6 сек с плавным замедлением
      />

      {/* Анимированный заголовок: выезжает снизу вверх через 0.2 сек после загрузки */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Добро пожаловать в Habit Tracker!
      </motion.h1>

      {/* Подзаголовок с кратким описанием */}
      <p>Создавайте привычки, достигайте целей!</p>

      {/* Анимированный блок с кнопкой перехода на страницу привычек */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        {/* Ссылка-кнопка, ведущая на маршрут "/habits" */}
        <NavLink to="/habits" className={styles.link}>
          Начать
        </NavLink>
      </motion.div>
    </div>
  );
};

export default HomePage;