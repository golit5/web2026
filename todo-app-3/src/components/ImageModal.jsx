function ImageModal({ image, onClose }) {
  if (!image) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={image.url} alt={image.title} />
        <p>{image.title}</p>
        <button onClick={onClose}>Закрыть</button>
      </div>
    </div>
  )
}

export default ImageModal
