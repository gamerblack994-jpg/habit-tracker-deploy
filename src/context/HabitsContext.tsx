import React, { createContext, useContext, useReducer, ReactNode } from 'react';
// Подключаем редьюсер для управления состоянием списка привычек
import { habitsReducer } from '../reducers/habitsReducer';
// Импортируем единые типы привычки и действий из папки types твоего проекта
import { Habit, HabitAction } from '../types/habits';

// Описываем структуру данных, которые будут доступны через контекст
interface HabitsContextType {
  habits: Habit[];
  dispatch: React.Dispatch<HabitAction>;
}

// Создаём сам контекст (по умолчанию undefined, пока не обёрнут в провайдер)
const HabitsContext = createContext<HabitsContextType | undefined>(undefined);

// Компонент-провайдер, который хранит общее состояние привычек и раздаёт его всем дочерним страницам
export const HabitsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [habits, dispatch] = useReducer(habitsReducer, []);

  return (
    <HabitsContext.Provider value={{ habits, dispatch }}>
      {children}
    </HabitsContext.Provider>
  );
};

// Пользовательский хук для удобного доступа к привычкам и dispatch из любого компонента
export const useHabits = (): HabitsContextType => {
  const context = useContext(HabitsContext);
  if (context === undefined) {
    throw new Error('useHabits должен использоваться внутри HabitsProvider');
  }
  return context;
};