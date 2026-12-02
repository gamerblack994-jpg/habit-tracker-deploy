import React from 'react';
// Импортируем компоненты для настройки клиентской маршрутизации (переключения страниц без перезагрузки)
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// Импортируем основные страницы приложения: начальную страницу, трекер привычек и аналитику
import HomePage from './pages/HomePage/HomePage';
import HabitsPage from './pages/HabitsPage/HabitsPage';
import StatsPage from './pages/StatsPage/StatsPage';
// Импортируем провайдер глобального состояния привычек, чтобы делиться данными между страницами
import { HabitsProvider } from './context/HabitsContext';

const App: React.FC = () => {
  return (
    // Оборачиваем всё приложение в HabitsProvider, чтобы хук useHabits() работал на любой странице
    <HabitsProvider>
      {/* BrowserRouter отслеживает текущий URL в адресной строке браузера */}
      <BrowserRouter>
        {/* Routes подбирает первый маршрут, который совпадает с текущим адресом */}
        <Routes>
          {/* При открытии корневого пути "/" показываем начальную страницу HomePage */}
          <Route path="/" element={<HomePage />} />

          {/* Маршрут для главной рабочей страницы со списком привычек */}
          <Route path="/habits" element={<HabitsPage />} />

          {/* Маршрут для страницы статистики (данные о привычках она берёт сама из контекста) */}
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </BrowserRouter>
    </HabitsProvider>
  );
};

// Экспортируем корневой компонент приложения для подключения в index.tsx
export default App;