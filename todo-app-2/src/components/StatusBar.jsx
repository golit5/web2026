const stateLabels = {
  empty: 'Пустая галерея',
  loading: 'Загрузка изображения...',
  gallery: 'Отображение сетки',
  viewing: 'Просмотр изображения',
  error: 'Ошибка загрузки',
}

const stateColors = {
  empty: '#888',
  loading: '#e6a817',
  gallery: '#27ae60',
  viewing: '#4a90d9',
  error: '#e74c3c',
}

function StatusBar({ appState }) {
  return (
    <div className="status-bar" style={{ borderLeftColor: stateColors[appState] }}>
      Состояние: <strong>{stateLabels[appState]}</strong>
    </div>
  )
}

export default StatusBar
