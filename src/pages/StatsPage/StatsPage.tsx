import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './StatsPage.module.scss';
import Header from '../../components/Header';
import { calculateAllStats, Stats } from '../../utils/statsCalculations';
// Подключаем хук глобального контекста вместо импорта типа Habit
import { useHabits } from '../../context/HabitsContext';

const StatsPage: React.FC = () => {
  // Получаем актуальный список привычек напрямую из контекста (пропсы больше не нужны)
  const { habits } = useHabits();
  // Мемоизируем расчёт статистики, чтобы не пересчитывать её заново при каждом рендере
  const stats: Stats = useMemo(() => calculateAllStats(habits), [habits]);
  // Анимация контейнера с карточками статистики
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Анимация появления каждой отдельной карточки
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      className={styles.statsPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Header />

      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Статистика привычек
      </motion.h1>

      <motion.p
        className={styles.description}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Анализируйте свой прогресс и достигайте большего!
      </motion.p>

      {/* Сетка из 4 карточек с показателями */}
      <motion.div
        className={styles.statsContainer}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 1. Карточка общего прогресса с круговой диаграммой */}
        <motion.div
          className={`${styles.statCard} ${styles.progressCard}`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <div className={styles.statIcon}>📊</div>
          <h3>Общий прогресс</h3>
          <div className={styles.progressCircle}>
            <div
              className={styles.progressFill}
              style={{
                background: `conic-gradient(#10B981 ${stats.totalProgress * 3.6}deg, #E2E8F0 0deg)`,
              }}
            />
            <span className={styles.progressText}>{stats.totalProgress}%</span>
          </div>
          <p>Средний прогресс по всем привычкам</p>
        </motion.div>

        {/* 2. Карточка выполненных за сегодня привычек */}
        <motion.div
          className={`${styles.statCard} ${styles.completedCard}`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <div className={styles.statIcon}>✅</div>
          <h3>Выполнено сегодня</h3>
          <div className={styles.bigNumber}>{stats.completedToday}</div>
          <p>из {stats.totalHabits} привычек</p>
        </motion.div>

        {/* 3. Карточка лучшей привычки */}
        <motion.div
          className={`${styles.statCard} ${styles.bestCard}`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <div className={styles.statIcon}>🏆</div>
          <h3>Лучшая привычка</h3>
          {stats.bestHabit ? (
            <>
              <div className={styles.bestHabitName}>{stats.bestHabit.name}</div>
              <div className={styles.bestProgress}>{stats.bestHabit.progress}%</div>
            </>
          ) : (
            <p>Нет данных</p>
          )}
        </motion.div>

        {/* 4. Карточка серии успехов */}
        <motion.div
          className={`${styles.statCard} ${styles.streakCard}`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
        >
          <div className={styles.statIcon}>🔥</div>
          <h3>Серия успехов</h3>
          <div className={styles.bigNumber}>{stats.streak}</div>
          <p>дней продуктивности</p>
        </motion.div>
      </motion.div>

{/* Общий горизонтальный контейнер для кнопок */}
      <motion.div
        className={styles.buttonsRow}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        {/* Анимированная кнопка возврата к привычкам */}
        <motion.div
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Link to="/habits" className={styles.ctaButton}>
            Вернуться к привычкам
          </Link>
        </motion.div>

        {/* Анимированная кнопка «Добавить первую привычку» (показывается, если список пуст) */}
        {habits.length === 0 && (
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.07, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/habits" className={styles.emptyButton}>
              Добавить первую привычку
            </Link>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default StatsPage;