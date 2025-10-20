import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ImageCard from './components/ImageCard';
import './App.css'; 

function App() {
  // aca creamos un estado donde despues guardaremos la url de la imagen
  const [imageUrl, setImageUrl] = useState('');
  // otro estado para detectar clicks y que se haga el evento
  const [fetchTrigger, setFetchTrigger] = useState(0); 
  const [isLoading, setIsLoading] = useState(false);

  const imageWidth = 400;
  const imageHeight = 300;

  //usamos async para obtener la imagen
  const fetchRandomImage = async () => {
    setIsLoading(true);
    // la api que use es la de picsum
    const apiUrl = `https://picsum.photos/${imageWidth}/${imageHeight}?random=${Date.now()}`;

    try {
      
      setImageUrl(apiUrl);
      
    } catch (error) {
      console.error('Error fetching the random image:', error);
      setImageUrl(''); 
    } finally {
      setIsLoading(false);
    }
  };

  
  useEffect(() => {
    fetchRandomImage();
  }, [fetchTrigger]); 

  // evento para el botón
  const handleFetchNewImage = () => {
    setFetchTrigger(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <h1>Random Image</h1>
      
      {/* Componente para mostrar la imagen */}
      <ImageCard imageUrl={imageUrl} />

      {/* Botón para la nueva imagen */}
      <button 
        onClick={handleFetchNewImage} 
        disabled={isLoading}
        className="fetch-button"
      >
        {isLoading ? 'Fetching...' : 'Fetch New Random Image'}
      </button>
    </div>
  );
}

export default App;