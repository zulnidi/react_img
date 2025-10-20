import React from 'react';

function ImageCard({ imageUrl }) {
  return (
    <div className="image-card">
      {/* Muestra la imagen. con el atributo 'key' , esté forzará a React a actualizar la imagen 
         si por ejemplo la url base no cambia, pero el contenido es diferente. */}
      {imageUrl ? (
        <img 
          src={imageUrl} 
          alt="Random Scenery" 
          className="random-image" 
          key={imageUrl} 
        />
      ) : (
        <div className="loading-placeholder">Cargando imagen...</div>
      )}
    </div>
  );
}

export default ImageCard;