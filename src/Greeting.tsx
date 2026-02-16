import React from 'react';

/**
 * Задание 1.2: Динамическое приветствие 
 * Используем логику времени и инлайновые стили [cite: 35, 39]
 */
const Greeting = () => {
  // Получаем текущий час [cite: 34]
  const currentHour = new Date().getHours();
  
  let message = "";
  let textColor = "";

  // Логика определения времени согласно заданию [cite: 35, 36, 37, 38]
  if (currentHour >= 6 && currentHour < 12) {
    message = "Good Morning";
    textColor = "#FFD700"; // Золотой для утра
  } else if (currentHour >= 12 && currentHour < 18) {
    message = "Good Afternoon";
    textColor = "#FF8C00"; // Оранжевый для дня
  } else {
    message = "Good Evening";
    textColor = "#483D8B"; // Темно-синий для вечера
  }

  // Применяем динамический цвет через объект стилей [cite: 39]
  const textStyle = {
    color: textColor,
    fontSize: '2rem',
    fontWeight: 'bold' as const,
    textAlign: 'center' as const,
    margin: '20px'
  };

  return (
    <div style={{ marginTop: '30px' }}>
      <h1 style={textStyle}>{message}</h1>
    </div>
  );
};

export default Greeting;