const API_BASE_URL = 'http://localhost:7070';

export const api = {
  // Получить все заметки
  async getNotes() {
    const response = await fetch(`${API_BASE_URL}/notes`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  },

  // Добавить новую заметку
  async addNote(content) {
    const response = await fetch(`${API_BASE_URL}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: 0,
        content: content
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // Проверяем, есть ли контент в ответе
    const contentLength = response.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > 0) {
      return await response.json();
    } else {
      // Если ответ пустой (статус 204), просто возвращаем null
      return null;
    }
  },

  // Удалить заметку
  async deleteNote(id) {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
      method: 'DELETE'
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // Аналогично проверяем контент для DELETE
    const contentLength = response.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > 0) {
      return await response.json();
    } else {
      return true;
    }
  }
};