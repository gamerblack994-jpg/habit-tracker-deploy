// Импортируем единый интерфейс Habit из папки types (или оставляем экспорт для совместимости)
import { Habit } from '../types/habits';

// Базовый адрес локального сервера json-server
const API_URL = 'http://localhost:3001';

// Экспортируем объект со всеми методами для работы с привычками на сервере
export const habitsApi = {
  // 1. Получение всего списка привычек с сервера (GET)
  async getHabits(): Promise<Habit[]> {
    const response = await fetch(`${API_URL}/habits`);
    if (!response.ok) throw new Error('Не удалось загрузить привычки');
    return response.json();
  },

  // 2. Создание новой привычки на сервере (POST)
  async addHabit(name: string): Promise<Habit> {
    const response = await fetch(`${API_URL}/habits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, progress: 0 }),
    });
    if (!response.ok) throw new Error('Не удалось добавить привычку');
    return response.json();
  },

  // 3. Обновление прогресса привычки по её id (PATCH)
  async updateHabit(id: number, progress: number): Promise<Habit> {
    const response = await fetch(`${API_URL}/habits/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress }),
    });
    if (!response.ok) throw new Error('Не удалось обновить прогресс');
    return response.json();
  },

  // 4. НОВЫЙ МЕТОД: Обновление названия привычки по её id (PATCH)
  async updateHabitName(id: number, name: string): Promise<Habit> {
    const response = await fetch(`${API_URL}/habits/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      // Передаем только новое название — json-server обновит name, не затронув progress
      body: JSON.stringify({ name }),
    });
    if (!response.ok) throw new Error('Не удалось обновить название привычки');
    return response.json();
  },

  // 5. Удаление привычки с сервера по её id (DELETE)
  async deleteHabit(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/habits/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Не удалось удалить привычку');
  },
};