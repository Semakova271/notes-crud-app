import React, { useState } from 'react'
import { api } from '../services/api'

interface NoteFormProps {
  onNoteAdded: () => void
  onError: (message: string) => void
}

const NoteForm: React.FC<NoteFormProps> = ({ onNoteAdded, onError }) => {
  const [content, setContent] = useState('')

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return
    
    try {
      await api.addNote(content)
      onNoteAdded()
      setContent('')
    } catch (error) {
      onError(`Ошибка при добавлении заметки: ${error.message}`)
    }
  }

  return (
    <div className="add-note-form">
      <h2 className="form-title">Новая заметка</h2>
      <form onSubmit={submitForm}>
        <textarea 
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Введите текст заметки..." 
          required 
        />
        <button type="submit" className="submit-btn">Добавить</button>
      </form>
    </div>
  )
}

export default NoteForm