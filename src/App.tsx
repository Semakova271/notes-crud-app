import React, { useState, useRef } from 'react'
import NoteList from './components/NoteList'
import NoteForm from './components/NoteForm'
import { api } from './services/api'
import './styles/main.css'

function App() {
  const [errorMessage, setErrorMessage] = useState('')
  const noteListRef = useRef<any>(null)

  const refreshNotes = async () => {
    if (noteListRef.current) {
      await noteListRef.current.loadNotes()
    }
  }

  const handleError = (message: string) => {
    setErrorMessage(message)
    setTimeout(() => {
      setErrorMessage('')
    }, 5000)
  }

  const clearError = () => {
    setErrorMessage('')
  }

  return (
    <div className="container">
      <header>
        <h1>Notes CRUD Application</h1>
        <p>Управление вашими заметками</p>
      </header>
      
      <button className="refresh-btn" onClick={refreshNotes}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4C7.58 4 4.01 7.58 4.01 12C4.01 16.42 7.58 20 12 20C15.73 20 18.84 17.45 19.73 14H17.65C16.83 16.33 14.61 18 12 18C8.69 18 6 15.31 6 12C6 8.69 8.69 6 12 6C13.66 6 15.14 6.69 16.22 7.78L13 11H20V4L17.65 6.35Z" fill="white"/>
        </svg>
        Обновить
      </button>
      
      {errorMessage && (
        <div className="error">
          {errorMessage}
          <button className="close-error" onClick={clearError}>×</button>
        </div>
      )}
      
      <NoteList 
        ref={noteListRef} 
        onError={handleError}
      />
      
      <div className="divider"></div>
      
      <NoteForm 
        onNoteAdded={refreshNotes}
        onError={handleError}
      />
    </div>
  )
}

export default App