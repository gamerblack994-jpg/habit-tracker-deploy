// Единый интерфейс, описывающий структуру одной привычки в приложении и базе данных
export interface Habit {
  id: number;       // Уникальный числовой идентификатор привычки
  name: string;     // Название привычки
  progress: number; // Текущий прогресс выполнения (от 0 до 100)
}

// Объединение (Union Type) всех команд, которые может обработать habitsReducer
export type HabitAction =
  | { type: 'SET_HABITS'; habits: Habit[] }                 // Полная загрузка списка с сервера
  | { type: 'ADD_HABIT'; name: string }                     // Добавление новой привычки
  | { type: 'UPDATE_HABIT'; id: number; progress: number }  // Обновление прогресса привычки
  | { type: 'DELETE_HABIT'; id: number }                    // Удаление привычки по id
  | { type: 'EDIT_HABIT_NAME'; id: number; name: string };  // Новое действие: изменение названия привычки по id