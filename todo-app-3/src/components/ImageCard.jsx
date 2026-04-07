import { useState } from 'react'

function ImageCard({ image, onDelete, onSelect }) {
  const [imgState, setImgState] = useState('loading') // loading | loaded | error

  return (
    <div className="image-card">
      {imgState === 'loading' && (
        <div className="card-loading">Загрузка...</div>
      )}
      {imgState === 'error' && (
        <div className="card-error">Ошибка загрузки</div>
      )}
      <img
        src={image.url}
        alt={image.title}
        style={{ display: imgState === 'loaded' ? 'block' : 'none' }}
        onClick={() => onSelect(image)}
        onLoad={() => setImgState('loaded')}
        onError={() => setImgState('error')}
      />
      <div className="image-card-info">
        <span>{image.title}</span>
        <button className="delete-btn" onClick={() => onDelete(image.id)}>
          ✕
        </button>
      </div>
    </div>
  )
}

export default ImageCard
