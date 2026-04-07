import { useState, useReducer } from 'react'
import Header from './components/Header'
import AddImageForm from './components/AddImageForm'
import Gallery from './components/Gallery'
import ImageModal from './components/ImageModal'
import StatusBar from './components/StatusBar'
import './App.css'

// начальные изображения для примера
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

/*
  Дискретно-событийная модель (состояния и переходы):

  Состояния (appState):
    - "empty"    — галерея пуста
    - "loading"  — идёт загрузка изображения
    - "gallery"  — отображение сетки изображений
    - "viewing"  — просмотр изображения в модалке
    - "error"    — ошибка загрузки

  События (action.type):
    - LOAD_IMAGE        — пользователь нажал «Добавить» → переход в loading
    - LOAD_SUCCESS      — изображение успешно загружено → переход в gallery/empty
    - LOAD_ERROR        — ошибка загрузки → переход в error
    - DELETE_IMAGE      — удаление изображения → переход в gallery/empty
    - SELECT_IMAGE      — клик по карточке → переход в viewing
    - CLOSE_MODAL       — закрытие модалки → переход в gallery/empty
    - DISMISS_ERROR     — закрытие ошибки → переход в gallery/empty
*/

const initialState = {
  images: initialImages,
  appState: 'gallery',    // текущее состояние системы
  selectedImage: null,
  error: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD_IMAGE':
      // событие: начало загрузки → переход в состояние loading
      return { ...state, appState: 'loading', error: null }

    case 'LOAD_SUCCESS': {
      // событие: успешная загрузка → переход в gallery
      const newImages = [...state.images, { ...action.payload, id: Date.now() }]
      return {
        ...state,
        images: newImages,
        appState: newImages.length > 0 ? 'gallery' : 'empty',
        error: null,
      }
    }

    case 'LOAD_ERROR':
      // событие: ошибка загрузки → переход в error
      return { ...state, appState: 'error', error: action.payload }

    case 'DELETE_IMAGE': {
      // событие: удаление → переход в gallery или empty
      const filtered = state.images.filter((img) => img.id !== action.payload)
      return {
        ...state,
        images: filtered,
        appState: filtered.length > 0 ? 'gallery' : 'empty',
      }
    }

    case 'SELECT_IMAGE':
      // событие: клик по карточке → переход в viewing
      return { ...state, appState: 'viewing', selectedImage: action.payload }

    case 'CLOSE_MODAL':
      // событие: закрытие модалки → обратно в gallery или empty
      return {
        ...state,
        appState: state.images.length > 0 ? 'gallery' : 'empty',
        selectedImage: null,
      }

    case 'DISMISS_ERROR':
      // событие: закрытие ошибки → обратно в gallery или empty
      return {
        ...state,
        appState: state.images.length > 0 ? 'gallery' : 'empty',
        error: null,
      }

    default:
      return state
  }
}

// имитация загрузки изображения (проверяем что URL ведёт на картинку)
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => reject(new Error('Не удалось загрузить изображение'))
    img.src = url
  })
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const handleAdd = async (newImage) => {
    // событие LOAD_IMAGE → переход в loading
    dispatch({ type: 'LOAD_IMAGE' })

    try {
      await loadImage(newImage.url)
      // событие LOAD_SUCCESS → переход в gallery
      dispatch({ type: 'LOAD_SUCCESS', payload: newImage })
    } catch (err) {
      // событие LOAD_ERROR → переход в error
      dispatch({ type: 'LOAD_ERROR', payload: err.message })
    }
  }

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_IMAGE', payload: id })
  }

  const handleSelect = (image) => {
    dispatch({ type: 'SELECT_IMAGE', payload: image })
  }

  const handleCloseModal = () => {
    dispatch({ type: 'CLOSE_MODAL' })
  }

  const handleDismissError = () => {
    dispatch({ type: 'DISMISS_ERROR' })
  }

  return (
    <div className="app">
      <Header count={state.images.length} />
      <StatusBar appState={state.appState} />
      <AddImageForm onAdd={handleAdd} isLoading={state.appState === 'loading'} />

      {state.appState === 'error' && (
        <div className="error-banner">
          <p>Ошибка: {state.error}</p>
          <button onClick={handleDismissError}>Закрыть</button>
        </div>
      )}

      {state.appState === 'loading' && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>Загрузка изображения...</p>
        </div>
      )}

      <Gallery
        images={state.images}
        onDelete={handleDelete}
        onSelect={handleSelect}
      />

      <ImageModal
        image={state.selectedImage}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default App
