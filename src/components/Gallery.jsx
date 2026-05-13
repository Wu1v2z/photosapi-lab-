import React, { useState, useEffect } from 'react';
import { fetchPhotos } from '../api/photosApi';
import './Gallery.css'; // Імпортуємо стилі

const Gallery = () => {
  // Зчитуємо сторінку з localStorage (якщо є) або ставимо 1 за замовчуванням
  const initialPage = Number(localStorage.getItem('currentPage')) || 1;

  // Стейт для даних
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(initialPage);

  // Викликаємо fetchPhotos при зміні page
  useEffect(() => {
    const loadData = async () => {
      setLoading(true); // Вмикаємо лоадер
      
      const data = await fetchPhotos(page, 4);
      setPhotos(data);
      
      setLoading(false); // Вимикаємо лоадер
    };

    loadData();

    // Записуємо поточну сторінку в localStorage
    localStorage.setItem('currentPage', page);
  }, [page]); // useEffect спрацює кожного разу, коли зміниться page

  // Обробники кнопок
  const handleNext = () => {
    setPage(prevPage => prevPage + 1);
  };

  const handlePrev = () => {
    if (page > 1) {
      setPage(prevPage => prevPage - 1);
    }
  };

  return (
    <div className="gallery-container">
      <h1>Галерея зображень</h1>
      
      {/* Відображення лоадера або контенту */}
      {loading ? (
        <div className="loader">Завантаження картинок...</div>
      ) : (
        <div className="photos-grid">
          {photos.map((photo) => (
            <div key={photo.id} className="photo-card">
              <img src={photo.download_url} alt={`Автор: ${photo.author}`} />
              <p>Автор: <strong>{photo.author}</strong></p>
            </div>
          ))}
        </div>
      )}

      {/* Пагінація */}
      <div className="pagination">
        <button 
          onClick={handlePrev} 
          disabled={page <= 1} 
          className={page <= 1 ? "disabled" : ""}
        >
          Попередні
        </button>
        
        <span className="page-counter">Сторінка: {page}</span>
        
        <button onClick={handleNext}>
          Наступні
        </button>
      </div>
    </div>
  );
};

export default Gallery;