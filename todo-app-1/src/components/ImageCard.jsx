function ImageCard({ image, onDelete, onSelect }) {
  return (
    <div className="image-card">
      <img
        src={image.url}
        alt={image.title}
        onClick={() => onSelect(image)}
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
