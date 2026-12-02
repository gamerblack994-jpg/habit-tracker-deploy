import React, { useState } from 'react';
// Импортируем motion для плавных анимаций появления, наведения и перестроения карточек
import { motion } from 'framer-motion';
import styles from './HabitList.module.scss';
// Оставляем твой точный путь к компоненту кнопки и единому типу Habit
import HabitButton from '../HabitButton';
import { Habit } from '../../types/habits';
// Сохраняем иконки галочки и корзины (вызываем как функции для совместимости с React 18)
import { FaTrash, FaCheck, FaPencilAlt, FaSave, FaTimes } from 'react-icons/fa';

// Добавляем новый обязательный пропс onEdit для передачи обновлённого названия наверх
interface HabitListProps {
  habits: Habit[];
  onMark: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, name: string) => void;
}

// Анимация общего контейнера списка с каскадным появлением дочерних карточек
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Анимация отдельной карточки (появление снизу и плавный уход влево при удалении)
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
  exit: {
    opacity: 0,
    x: -100,
    transition: { duration: 0.3 },
  },
};

const HabitList: React.FC<HabitListProps> = ({ habits, onMark, onDelete, onEdit }) => {
  // ID привычки, которая сейчас редактируется (null — ни одна не редактируется)
  const [editingId, setEditingId] = useState<number | null>(null);
  // Текущий текст внутри поля ввода при редактировании
  const [editValue, setEditValue] = useState<string>('');

  // Включение режима редактирования по клику на название привычки
  const handleEditStart = (habit: Habit) => {
    setEditingId(habit.id);
    setEditValue(habit.name);
  };

  // Сохранение нового названия (при нажатии Enter или потере фокуса onBlur)
  const handleEditSave = (id: number) => {
    // Сохраняем только если строка не пустая после удаления пробелов по краям
    if (editValue.trim()) {
      onEdit(id, editValue.trim());
    }
    setEditingId(null);
    setEditValue('');
  };

  // Отмена редактирования без сохранения (по клавише Escape)
  const handleEditCancel = () => {
    setEditingId(null);
    setEditValue('');
  };

  // Обработка нажатий клавиш Enter (сохранить) и Escape (отменить) в поле ввода
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, id: number) => {
    if (e.key === 'Enter') {
      handleEditSave(id);
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  return (
    <motion.div
      className={styles.habitContainer}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {habits.map((habit) => (
        <motion.div
          key={habit.id}
          className={styles.habitCard}
          variants={itemVariants}
          // Плавная адаптация размеров карточки при смене текста на инпут
          layout
          // Отключаем увеличение карточки при наведении, пока она находится в режиме редактирования
          whileHover={{ scale: editingId === habit.id ? 1 : 1.02 }}
          whileTap={{ scale: 0.98 }}
          exit="exit"
        >
          {/* Условный рендеринг: если редактируем эту карточку — показываем <input>, иначе — текст названия */}
          {editingId === habit.id ? (
            <div className={styles.editContainer}>
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, habit.id)}
                className={styles.editInput}
                autoFocus
              />
            <div className={styles.editActions}>
              <HabitButton
                text="Сохранить"
                icon={FaSave({})}
                onClick={() => handleEditSave(habit.id)}
                className={styles.saveButton}
              />
              <HabitButton
                text="Отменить"
                icon={FaTimes({})}
                onClick={handleEditCancel}
                className={styles.cancelButton}
              />
             </div>
           </div>
          ) : (
            <div
              className={styles.habitHeader}
              onDoubleClick={() => handleEditStart(habit)}
              title="Дважды кликните, чтобы изменить название"
            >
              <span className={styles.habitName}>{habit.name}</span>
              <span className={styles.editIcon}>{FaPencilAlt({})}</span>
            </div>
          )}

          <span className={styles.habitProgress}>Прогресс: {habit.progress}%</span>

          <div className={styles.buttonGroup}>
            {/* 1. Кнопка «Отметить выполнение» с иконкой галочки */}
            <HabitButton
              text="Отметить выполнение"
              icon={FaCheck({})}
              onClick={() => onMark(habit.id)}
              className={styles.habitButton}
            />

            {/* 2. Кнопка «Удалить» с иконкой корзины */}
            <HabitButton
              text="Удалить"
              icon={FaTrash({})}
              onClick={() => onDelete(habit.id)}
              className={styles.deleteButton}
            />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default HabitList;