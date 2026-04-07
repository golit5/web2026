import { useState } from 'react'
import Header from './components/Header'
import AddImageForm from './components/AddImageForm'
import Gallery from './components/Gallery'
import ImageModal from './components/ImageModal'
import './App.css'

// пару картинок для примера чтоб галерея не была пустой
const initialImages = [
  {
    id: 1,
    title: 'Горы',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
  },
  {
    id: 2,
    title: 'Океан',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
  },
  {
    id: 3,
    title: 'Лес',
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600',
  },
]

function App() {
  const [images, setImages] = useState(initialImages)
  const [selectedImage, setSelectedImage] = useState(null)

  const addImage = (newImage) => {
    setImages([...images, { ...newImage, id: Date.now() }])
  }

  const deleteImage = (id) => {
    setImages(images.filter((img) => img.id !== id))
  }

  return (
    <div className="app">
      <Header count={images.length} />
      <AddImageForm onAdd={addImage} />
      <Gallery
        images={images}
        onDelete={deleteImage}
        onSelect={setSelectedImage}
      />
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  )
}

export default App
