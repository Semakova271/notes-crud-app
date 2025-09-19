import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react'
import NoteCard from './NoteCard'
import { api } from '../services/api'

interface Note {
  id: number
  content: string
}

interface NoteListProps {
  onError: (message: string) => void
}

const NoteList = forwardRef(({ onError }: NoteListProps, ref) => {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)

  const loadNotes = async () => {
    try {
      setLoading(true)
      const notesData = await api.getNotes()
      setNotes(notesData)
    } catch (error) {
      onError(`Ошибка при загрузке заметок: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  useImperativeHandle(ref, () => ({
    loadNotes
  }))

  useEffect(() => {
    loadNotes()
  }, [])

  const handleNoteDeleted = (noteId: number) => {
    setNotes(notes.filter(note => note.id !== noteId))
  }

  if (loading) {
    return <div className="notes-container"><div className="loading">Загрузка заметок...</div></div>
  }

  if (notes.length === 0) {
    return <div className="notes-container"><div className="loading">Заметок пока нет</div></div>
  }

  return (
    <div className="notes-container">
      {notes.map(note => (
        <NoteCard 
          key={note.id} 
          note={note}
          onNoteDeleted={handleNoteDeleted}
          onError={onError}
        />
      ))}
    </div>
  )
})

export default NoteList