// Импортируем React и основные хуки:
// useEffect — для выполнения побочных эффектов (загрузки данных при открытии страницы),
// useCallback — для мемоизации функции загрузки, чтобы она не пересоздавалась при каждом рендере,
// useState — для управления локальным состоянием индикатора загрузки
import React, { useEffect, useCallback, useState } from 'react';
// Импортируем NavLink для навигации на страницу статистики без перезагрузки страницы
import { NavLink } from 'react-router-dom';
// Импортируем motion из framer-motion для создания плавных анимаций появления и взаимодействия
import { motion } from 'framer-motion';
// Подключаем локальные SCSS-стили страницы привычек
import styles from './HabitsPage.module.scss';
// Импортируем дочерние компоненты: шапку сайта, форму создания и список привычек
import Header from '../../components/Header';
import HabitForm from '../../components/HabitList/HabitForm';
import HabitList from '../../components/HabitList/HabitList';
// Импортируем сервис для отправки HTTP-запросов к json-server
import { habitsApi } from '../../services/api';
// Импортируем кастомный хук для доступа к глобальному состоянию привычек и функции dispatch
import { useHabits } from '../../context/HabitsContext';

const HabitsPage: React.FC = () => {
  // Получаем общий список привычек и функцию dispatch из глобального контекста HabitsContext
  const { habits, dispatch } = useHabits();
  // Локальное состояние для отображения спиннера, пока данные загружаются с сервера
  const [loading, setLoading] = useState<boolean>(true);

  // Мемоизируем асинхронную функцию загрузки списка привычек с сервера
  const loadHabits = useCallback(async () => {
    try {
      // Запрашиваем актуальный список привычек через GET-запрос
      const habitsData = await habitsApi.getHabits();
      // Сохраняем полученные привычки в глобальное состояние через редьюсер
      dispatch({ type: 'SET_HABITS', habits: habitsData });
    } catch (error) {
      console.error('Ошибка загрузки привычек:', error);
    } finally {
      // Вне зависимости от результата скрываем индикатор загрузки
      setLoading(false);
    }
  }, [dispatch]);

  // Запускаем загрузку привычек один раз при монтировании компонента
  useEffect(() => {
    loadHabits();
  }, [loadHabits]);

  // Обработчик добавления новой привычки (вызывается при отправке формы HabitForm)
  const addHabit = async (name: string) => {
    try {
      // Отправляем POST-запрос на сервер для сохранения новой привычки
      const newHabit = await habitsApi.addHabit(name);
      // Добавляем привычку в глобальный стейт
      dispatch({ type: 'ADD_HABIT', name: newHabit.name });
      // Повторно синхронизируем список с сервером, чтобы у новой записи сразу был корректный id из базы
      loadHabits();
    } catch (error) {
      console.error('Ошибка добавления привычки:', error);
    }
  };

  // Обработчик отметки выполнения привычки (+10% к прогрессу)
  const markHabit = async (id: number) => {
    try {
      // Находим нужную привычку в текущем списке по её идентификатору
      const habit = habits.find((h) => h.id === id);
      if (!habit) return;

      // Увеличиваем прогресс на 10%, но ограничиваем максимумом в 100%
      const newProgress = Math.min(habit.progress + 10, 100);
      // Сохраняем обновлённый прогресс на сервере (PATCH-запрос)
      await habitsApi.updateHabit(id, newProgress);
      // Обновляем прогресс привычки в глобальном состоянии
      dispatch({ type: 'UPDATE_HABIT', id, progress: newProgress });
    } catch (error) {
      console.error('Ошибка обновления привычки:', error);
    }
  };

  // Обработчик сохранения нового названия привычки после редактирования
  const editHabit = async (id: number, name: string) => {
    try {
      // Отправляем обновлённое название на сервер (PATCH-запрос)
      await habitsApi.updateHabitName(id, name);
      // Обновляем название привычки в глобальном контексте
      dispatch({ type: 'EDIT_HABIT_NAME', id, name });
    } catch (error) {
      console.error('Ошибка редактирования привычки:', error);
    }
  };

  // Обработчик удаления привычки по её id
  const deleteHabit = async (id: number) => {
    try {
      // Удаляем запись из базы данных на сервере (DELETE-запрос)
      await habitsApi.deleteHabit(id);
      // Удаляем привычку из списка в глобальном состоянии
      dispatch({ type: 'DELETE_HABIT', id });
    } catch (error) {
      console.error('Ошибка удаления привычки:', error);
    }
  };

  // Пока идёт загрузка данных с сервера, отображаем шапку и анимированный спиннер
  if (loading) {
    return (
      <div className={styles.habitsPage}>
        <Header />
        <div className={styles.loadingContainer}>
          <div className={styles.spinner} />
          <p className={styles.loadingText}>Загрузка ...</p>
        </div>
      </div>
    );
  }

  return (
    // Главный контейнер страницы с плавным проявлением (fade-in)
    <motion.div
      className={styles.habitsPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Шапка приложения с названием Habit Tracker */}
      <Header />

      {/* 1. Заголовок страницы: плавно выезжает сверху и увеличивается до 100% */}
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, y: -25, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        Ваши привычки
      </motion.h1>

      {/* 2. Подзаголовок страницы: появляется следом за главным заголовком */}
      <motion.p
        className={styles.description}
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        Отслеживайте свои привычки и достигайте целей!
      </motion.p>

      {/* 3. Форма добавления новой привычки: плавно всплывает снизу */}
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.35 }}
      >
        <HabitForm onAdd={addHabit} />
      </motion.div>

      {/* 4. Список карточек привычек: передаём массив данных и функции управления */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
      >
        <HabitList
          habits={habits}
          onMark={markHabit}
          onDelete={deleteHabit}
          onEdit={editHabit}
        />
      </motion.div>

      {/* 5. Кнопка перехода на страницу статистики с анимацией появления, наведения и нажатия */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        whileHover={{ scale: 1.05, y: -2 }} // При наведении слегка увеличивается и приподнимается
        whileTap={{ scale: 0.95 }}          // При клике упруго сжимается
      >
        <NavLink to="/stats" className={styles.statsButton}>
          Посмотреть статистику
        </NavLink>
      </motion.div>
    </motion.div>
  );
};

// Экспортируем компонент страницы привычек для подключения в маршрутизации App.tsx
export default HabitsPage;