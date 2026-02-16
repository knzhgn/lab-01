import React from 'react';

// Компонент карточки профиля [cite: 16]
const ProfileCard = () => {
  const userName = "Твое Имя"; 
  const userBio = "Я изучаю React и компоненты [cite: 4]";
  const imageUrl = "https://via.placeholder.com/150";

  // Стили в camelCase согласно требованиям [cite: 23]
  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    maxWidth: '300px',
    textAlign: 'center' as const
  };

  return (
    <div style={cardStyle}>
      <img src={imageUrl} alt="profile" style={{ borderRadius: '50%' }} />
      <h2>{userName}</h2>
      <p>{userBio}</p>
      <button>Contact Me</button>
    </div>
  );
};

export default ProfileCard;