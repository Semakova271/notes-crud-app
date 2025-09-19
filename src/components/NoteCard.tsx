import React from 'react'
import { api } from '../services/api'

interface Note {
  id: number
  content: string
}

interface NoteCardProps {
  note: Note
  onNoteDeleted: (id: number) => void
  onError: (message: string) => void
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onNoteDeleted, onError }) => {
  const deleteNote = async () => {
    try {
      await api.deleteNote(note.id)
      onNoteDeleted(note.id)
    } catch (error) {
      onError(`Ошибка при удалении заметки: ${error.message}`)
    }
  }

  return (
    <div className="note-card">
      <div className="note-content">{note.content}</div>
      <button className="delete-btn" onClick={deleteNote}>×</button>
    </div>
  )
}

export default NoteCard