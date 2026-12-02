import React, { useState } from 'react';
import styles from './HabitForm.module.scss';

// Типы параметров формы: принимает функцию onAdd от родительской страницы (HabitsPage)
interface HabitFormProps {
  onAdd: (name: string) => void;
}

// Компонент формы для добавления новой привычки
const HabitForm: React.FC<HabitFormProps> = ({ onAdd }) => {
  // Состояние value хранит текст, который пользователь прямо сейчас вводит в поле
  const [value, setValue] = useState('');

  // Обработчик отправки формы (срабатывает при клике на кнопку «Добавить» или нажатии Enter)
  const handleSubmit = (e: React.FormEvent) => {
    // Отменяем стандартную перезагрузку страницы браузером при отправке формы
    e.preventDefault();
    // Проверяем, что строка не пустая и не состоит из одних пробелов
    if (value.trim()) {
      // Передаем очищенное от лишних пробелов название привычки наверх в HabitsPage
      onAdd(value.trim());
      // Очищаем поле ввода после успешного добавления
      setValue('');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {/* Управляемое текстовое поле: его значение жестко связано с состоянием value */}
      <input
        type="text"
        placeholder="Введите привычку"
        value={value}
        // При каждом вводе символа обновляем состояние value
        onChange={(e) => setValue(e.target.value)}
        className={styles.input}
      />
      <button type="submit" className={styles.button}>
        Добавить
      </button>
    </form>
  );
};

export default HabitForm;