import { useReducer, useEffect } from 'react'
import Header from './components/Header'
import AddImageForm from './components/AddImageForm'
import Gallery from './components/Gallery'
import ImageModal from './components/ImageModal'
import StatusBar from './components/StatusBar'
import SearchBar from './components/SearchBar'
import Pagination from './components/Pagination'
import { fetchPhotos, createPhoto, deletePhoto } from './api'
import './App.css'

/*
  Дискретно-событийная модель + клиент-серверное взаимодействие

  Состояния (appState):
    - "loading"     — загрузка данных с сервера
    - "gallery"     — отображение сетки изображений
    - "empty"       — пустой результат (после поиска или удаления всех)
    - "viewing"     — просмотр изображения в модалке
    - "error"       — ошибка сетевого запроса
    - "adding"      — отправка POST-запроса на сервер
    - "deleting"    — отправка DELETE-запроса на сервер

  События (action.type):
    - FETCH_START / FETCH_SUCCESS / FETCH_ERROR — загрузка списка с API
    - ADD_START / ADD_SUCCESS / ADD_ERROR       — имитация POST на сервер
    - DELETE_START / DELETE_SUCCESS / DELETE_ERROR — имитация DELETE
    - SELECT_IMAGE / CLOSE_MODAL                — просмотр карточки
    - SET_SEARCH / SET_PAGE                     — поиск и пагинация
    - DISMISS_ERROR                             — закрытие ошибки
*/

const ITEMS_PER_PAGE = 9

const initialState = {
  images: [],
  appState: 'loading',
  selectedImage: null,
  error: null,
  search: '',
  page: 1,
  totalPages: 1,
}

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, appState: 'loading', error: null }

    case 'FETCH_SUCCESS': {
      const totalPages = Math.ceil(action.payload.total / ITEMS_PER_PAGE)
      return {
        ...state,
        images: action.payload.photos,
        totalPages,
        appState: action.payload.photos.length > 0 ? 'gallery' : 'empty',
        error: null,
      }
    }

    case 'FETCH_ERROR':
      return { ...state, appState: 'error', error: action.payload }

    case 'ADD_START':
      return { ...state, appState: 'adding', error: null }

    case 'ADD_SUCCESS':
      return {
        ...state,
        images: [action.payload, ...state.images],
        appState: 'gallery',
      }

    case 'ADD_ERROR':
      return { ...state, appState: 'error', error: action.payload }

    case 'DELETE_START':
      return { ...state, appState: 'deleting', error: null }

    case 'DELETE_SUCCESS': {
      const filtered = state.images.filter((img) => img.id !== action.payload)
      return {
        ...state,
        images: filtered,
        appState: filtered.length > 0 ? 'gallery' : 'empty',
      }
    }

    case 'DELETE_ERROR':
      return { ...state, appState: 'error', error: action.payload }

    case 'SELECT_IMAGE':
      return { ...state, appState: 'viewing', selectedImage: action.payload }

    case 'CLOSE_MODAL':
      return {
        ...state,
        appState: state.images.length > 0 ? 'gallery' : 'empty',
        selectedImage: null,
      }

    case 'SET_SEARCH':
      return { ...state, search: action.payload, page: 1 }

    case 'SET_PAGE':
      return { ...state, page: action.payload }

    case 'DISMISS_ERROR':
      return {
        ...state,
        appState: state.images.length > 0 ? 'gallery' : 'empty',
        error: null,
      }

    default:
      return state
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  // загрузка фото с сервера при смене страницы
  useEffect(() => {
    const loadPhotos = async () => {
      dispatch({ type: 'FETCH_START' })
      try {
        const data = await fetchPhotos(state.page, ITEMS_PER_PAGE)
        dispatch({ type: 'FETCH_SUCCESS', payload: data })
      } catch (err) {
        dispatch({ type: 'FETCH_ERROR', payload: err.message })
      }
    }
    loadPhotos()
  }, [state.page])

  // имитация POST-запроса
  const handleAdd = async (newImage) => {
    dispatch({ type: 'ADD_START' })
    try {
      const created = await createPhoto(newImage)
      dispatch({ type: 'ADD_SUCCESS', payload: created })
    } catch (err) {
      dispatch({ type: 'ADD_ERROR', payload: err.message })
    }
  }

  // имитация DELETE-запроса
  const handleDelete = async (id) => {
    dispatch({ type: 'DELETE_START' })
    try {
      await deletePhoto(id)
      dispatch({ type: 'DELETE_SUCCESS', payload: id })
    } catch (err) {
      dispatch({ type: 'DELETE_ERROR', payload: err.message })
    }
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

  // фильтрация по поисковому запросу (на клиенте)
  const filteredImages = state.search
    ? state.images.filter((img) =>
        img.title.toLowerCase().includes(state.search.toLowerCase())
      )
    : state.images

  const isLoading = state.appState === 'loading'
  const isAdding = state.appState === 'adding'
  const isDeleting = state.appState === 'deleting'

  return (
    <div className="app">
      <Header count={filteredImages.length} />
      <StatusBar appState={state.appState} />
      <AddImageForm onAdd={handleAdd} isLoading={isAdding} />
      <SearchBar
        query={state.search}
        onChange={(val) => dispatch({ type: 'SET_SEARCH', payload: val })}
      />

      {state.appState === 'error' && (
        <div className="error-banner">
          <p>Ошибка: {state.error}</p>
          <button onClick={handleDismissError}>Закрыть</button>
        </div>
      )}

      {(isLoading || isDeleting) && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>{isDeleting ? 'Удаление...' : 'Загрузка с сервера...'}</p>
        </div>
      )}

      {!isLoading && (
        <>
          <Gallery
            images={filteredImages}
            onDelete={handleDelete}
            onSelect={handleSelect}
          />
          {!state.search && (
            <Pagination
              page={state.page}
              totalPages={state.totalPages}
              onPageChange={(p) => dispatch({ type: 'SET_PAGE', payload: p })}
            />
          )}
        </>
      )}

      <ImageModal
        image={state.selectedImage}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default App
