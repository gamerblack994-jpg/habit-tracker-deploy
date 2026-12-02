// Импортируем единый интерфейс привычки из папки types твоего проекта
import { Habit } from '../types/habits';

// Интерфейс объекта со всеми рассчитанными показателями статистики
export interface Stats {
  totalProgress: number;   // Средний процент прогресса по всем привычкам
  completedToday: number;  // Количество привычек, выполненных на 100%
  bestHabit: Habit | null; // Привычка с самым высоким прогрессом (или null, если список пуст)
  totalHabits: number;     // Общее количество привычек
  streak: number;          // Условная серия выполнения (в днях)
}

// 1. Расчёт среднего общего прогресса по всем привычкам (в процентах)
export const calculateTotalProgress = (habits: Habit[]): number => {
  if (habits.length === 0) return 0;
  const total = habits.reduce((sum, habit) => sum + habit.progress, 0);
  return Math.round(total / habits.length);
};

// 2. Подсчёт количества полностью выполненных привычек (прогресс 100% и выше)
export const calculateCompletedToday = (habits: Habit[]): number => {
  return habits.filter((habit) => habit.progress >= 100).length;
};

// 3. Поиск лучшей привычки с максимальным прогрессом
export const findBestHabit = (habits: Habit[]): Habit | null => {
  if (habits.length === 0) return null;
  return habits.reduce((best, current) =>
    current.progress > best.progress ? current : best
  );
};

// 4. Расчёт текущей серии выполнения
export const calculateStreak = (habits: Habit[]): number => {
  // Защита от деления на ноль, если привычек пока нет
  if (habits.length === 0) return 0;
  const completedCount = habits.filter((habit) => habit.progress >= 100).length;
  return Math.floor((completedCount / habits.length) * 10);
};

// 5. Единая функция, собирающая всю статистику в один объект
export const calculateAllStats = (habits: Habit[]): Stats => {
  return {
    totalProgress: calculateTotalProgress(habits),
    completedToday: calculateCompletedToday(habits),
    bestHabit: findBestHabit(habits),
    totalHabits: habits.length,
    streak: calculateStreak(habits),
  };
};