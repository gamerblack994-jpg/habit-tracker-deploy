// Импортируем интерфейс привычки и объединение всех доступных действий
import { Habit, HabitAction } from '../types/habits';

// Чистая функция-редьюсер: принимает текущее состояние массива привычек и действие,
// а возвращает новый обновлённый массив состояния
export const habitsReducer = (state: Habit[], action: HabitAction): Habit[] => {
  switch (action.type) {
    // 1. Запись всего списка привычек, загруженного с сервера
    case 'SET_HABITS':
      return action.habits;

    // 2. Добавление новой привычки в конец списка
    case 'ADD_HABIT':
      const newHabit: Habit = {
        id: Date.now(),
        name: action.name,
        progress: 0,
      };
      return [...state, newHabit];

    // 3. Обновление прогресса выполнения по id привычки
    case 'UPDATE_HABIT':
      return state.map((habit) =>
        habit.id === action.id
          ? { ...habit, progress: action.progress }
          : habit
      );

    // 4. Удаление привычки из массива по её id
    case 'DELETE_HABIT':
      return state.filter((habit) => habit.id !== action.id);

    // 5. НОВОЕ ДЕЙСТВИЕ: Редактирование названия привычки по её id
    case 'EDIT_HABIT_NAME':
      return state.map((habit) =>
        // Находим нужную привычку и создаём её копию с новым названием (progress остаётся прежним)
        habit.id === action.id
          ? { ...habit, name: action.name }
          : habit
      );

    // Если пришло неизвестное действие — возвращаем состояние без изменений
    default:
      return state;
  }
};