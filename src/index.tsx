import React from 'react';
import ReactDOM from 'react-dom/client';
// Подключаем глобальные стили всего приложения
import './styles/global.scss';
// Импортируем главный корневой компонент приложения
import App from './App';
// Утилита для замера производительности приложения (создается стандартным шаблоном React)
import reportWebVitals from './reportWebVitals';

// Находим в public/index.html элемент <div id="root"></div>, куда React встроит весь сайт
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

// Отрисовываем (рендерим) приложение внутри корневого элемента
root.render(
  // StrictMode — режим строгой проверки, который помогает находить потенциальные ошибки при разработке
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Запускаем сбор метрик производительности (не влияет на работу интерфейса)
reportWebVitals();