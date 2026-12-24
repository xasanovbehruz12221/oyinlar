import { useState } from 'react'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts'

async function sendRequest(url, options) {
  try {
    const response = await fetch(url, options)
    if (!response.ok) {
      return { status: response.status, error: `HTTP ${response.status}` }
    }

    const data = await response.json()
    return { status: response.status, data }
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : String(error),
    }
  }
}

function ResultCard({ title, result, showId = false }) {
  return (
    <div className="posts-crud__result">
      <h2>{title}</h2>
      {!result ? (
        <p className="status">Hali so‘rov yuborilmadi.</p>
      ) : (
        <>
          {result.status !== undefined && (
            <p className="status">Status: {result.status}</p>
          )}
          {result.error ? (
            <p className="status error">Xato: {result.error}</p>
          ) : (
            <>
              {showId && (
                <p className="status">ID: {result.data?.id ?? 'Javobda ID yo‘q'}</p>
              )}
              <p className="status">Javob:</p>
              <pre>{JSON.stringify(result.data ?? null, null, 2)}</pre>
            </>
          )}
        </>
      )}
    </div>
  )
}

export default function PostsCrud() {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [editTitle, setEditTitle] = useState('')
  const [createResult, setCreateResult] = useState(null)
  const [editResult, setEditResult] = useState(null)
  const [deleteResult, setDeleteResult] = useState(null)
  const [isCreating, setIsCreating] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleCreate(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedBody = body.trim()

    if (!trimmedTitle || !trimmedBody) {
      setCreateResult({ error: 'Sarlavha va matnni to‘ldiring.' })
      return
    }

    setIsCreating(true)
    const result = await sendRequest(POSTS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: trimmedTitle,
        body: trimmedBody,
        userId: 1,
      }),
    })
    setCreateResult(result)
    setIsCreating(false)
  }

  async function handleEdit(event) {
    event.preventDefault()
    const trimmedTitle = editTitle.trim()

    if (!trimmedTitle) {
      setEditResult({ error: 'Yangi sarlavhani kiriting.' })
      return
    }

    setIsEditing(true)
    const result = await sendRequest(`${POSTS_URL}/1`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: trimmedTitle,
        body: body.trim(),
        userId: 1,
      }),
    })
    setEditResult(result)
    setIsEditing(false)
  }

  async function handleDelete() {
    setIsDeleting(true)
    const result = await sendRequest(`${POSTS_URL}/1`, { method: 'DELETE' })
    setDeleteResult(result)
    setIsDeleting(false)
  }

  return (
    <section className="posts-crud">
      <h1>Postlar CRUD (API)</h1>

      <div className="posts-crud__forms">
        <form className="posts-crud__form" onSubmit={handleCreate}>
          <h2>Yangi post</h2>
          <label>
            Sarlavha
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <label>
            Matn
            <textarea
              rows="4"
              value={body}
              onChange={(event) => setBody(event.target.value)}
            />
          </label>
          <button type="submit" className="primary" disabled={isCreating}>
            {isCreating ? 'Yuborilmoqda…' : '➕ Yuborish'}
          </button>
        </form>

        <form className="posts-crud__form" onSubmit={handleEdit}>
          <h2>Post sarlavhasini tahrirlash</h2>
          <label>
            Yangi sarlavha
            <input
              type="text"
              value={editTitle}
              onChange={(event) => setEditTitle(event.target.value)}
            />
          </label>
          <button type="submit" className="primary" disabled={isEditing}>
            {isEditing ? 'Tahrirlanmoqda…' : '✏️ Tahrirlash'}
          </button>
        </form>

        <div className="posts-crud__delete">
          <h2>Postni o‘chirish</h2>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? 'O‘chirilmoqda…' : '🗑️ O‘chirish'}
          </button>
        </div>
      </div>

      <div className="posts-crud__results">
        <ResultCard title="POST /posts" result={createResult} showId />
        <ResultCard title="PUT /posts/1" result={editResult} />
        <ResultCard title="DELETE /posts/1" result={deleteResult} />
      </div>
    </section>
  )
}
