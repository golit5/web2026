const BASE_URL = 'https://jsonplaceholder.typicode.com'

// GET — загрузка списка фото с пагинацией
export async function fetchPhotos(page = 1, limit = 9) {
  const res = await fetch(
    `${BASE_URL}/photos?_page=${page}&_limit=${limit}`
  )
  if (!res.ok) throw new Error('Ошибка загрузки данных с сервера')

  const total = res.headers.get('X-Total-Count')
  const data = await res.json()

  // заменяем placeholder картинки на picsum для красоты
  const photos = data.map((photo) => ({
    id: photo.id,
    title: photo.title,
    url: `https://picsum.photos/id/${photo.id}/600/400`,
    thumbnailUrl: `https://picsum.photos/id/${photo.id}/300/200`,
  }))

  return { photos, total: Number(total) }
}

// GET — загрузка одного фото по id
export async function fetchPhotoById(id) {
  const res = await fetch(`${BASE_URL}/photos/${id}`)
  if (!res.ok) throw new Error('Фото не найдено')

  const photo = await res.json()
  return {
    id: photo.id,
    title: photo.title,
    url: `https://picsum.photos/id/${photo.id}/600/400`,
    thumbnailUrl: `https://picsum.photos/id/${photo.id}/300/200`,
  }
}

// POST — имитация добавления фото
export async function createPhoto({ title, url }) {
  const res = await fetch(`${BASE_URL}/photos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, url, albumId: 1 }),
  })
  if (!res.ok) throw new Error('Ошибка при добавлении фото')

  const data = await res.json()
  return { id: data.id, title, url }
}

// DELETE — имитация удаления фото
export async function deletePhoto(id) {
  const res = await fetch(`${BASE_URL}/photos/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Ошибка при удалении фото')
  return id
}
