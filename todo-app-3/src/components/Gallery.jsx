import ImageCard from './ImageCard'

function Gallery({ images, onDelete, onSelect }) {
  if (images.length === 0) {
    return (
      <div className="gallery-empty">
        <p>Галерея пуста. Добавьте первое изображение!</p>
      </div>
    )
  }

  return (
    <div className="gallery-grid">
      {images.map((img) => (
        <ImageCard
          key={img.id}
          image={img}
          onDelete={onDelete}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}

export default Gallery
