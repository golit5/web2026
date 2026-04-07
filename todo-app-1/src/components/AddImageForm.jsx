import { useState } from 'react'

function AddImageForm({ onAdd }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!url.trim() || !title.trim()) return

    onAdd({ url: url.trim(), title: title.trim() })
    setUrl('')
    setTitle('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Название изображения"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="url"
        placeholder="Ссылка на изображение (URL)"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button type="submit">Добавить</button>
    </form>
  )
}

export default AddImageForm
