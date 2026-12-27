
import { useState, useEffect } from 'react'
import API_URL, { apiFetch } from './api'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [subjects, setSubjects] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [subjectName, setSubjectName] = useState('')
  const [subjectCode, setSubjectCode] = useState('')
  const [assignments, setAssignments] = useState([])
  const [studySessions, setStudySessions] = useState([])
  const [materials, setMaterials] = useState([])
  const [messages, setMessages] = useState([])
  const [userMessage, setUserMessage] = useState('')
  const [showStudyForm, setShowStudyForm] = useState(false)
  const [studyTitle, setStudyTitle] = useState('')
  const [studySubject, setStudySubject] = useState('')
  const [studyDate, setStudyDate] = useState('')
  const [studyTime, setStudyTime] = useState('')
  const [showAssignmentForm, setShowAssignmentForm] = useState(false)
  const [assignmentTitle, setAssignmentTitle] = useState('')
  const [assignmentSubject, setAssignmentSubject] = useState('')
  const [assignmentDate, setAssignmentDate] = useState('')
  const [assignmentPriority, setAssignmentPriority] = useState('Medium')
  const [theme, setTheme] = useState(
  () => localStorage.getItem('studyBloomTheme') || 'light'
)
  const [token, setToken] = useState(
  () => localStorage.getItem('studyBloomToken') || ''
)
  const [isLoggedIn, setIsLoggedIn] = useState(
  () => !!localStorage.getItem('studyBloomToken')
)
  const [showRegister, setShowRegister] = useState(false)
  const [authUsername, setAuthUsername] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const handleLogin = async (e) => {
  e.preventDefault()
  setAuthError('')
  setAuthLoading(true)

  try {
     const response = await fetch(`${API_URL}/token/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: authUsername,
        password: authPassword,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error('Invalid username or password.')
    }

    localStorage.setItem('studyBloomToken', data.access)
    localStorage.setItem('studyBloomRefresh', data.refresh)
    setToken(data.access)
    setIsLoggedIn(true)
    setAuthPassword('')
  } catch (error) {
    setAuthError(error.message)
  } finally {
    setAuthLoading(false)
  }
}


const handleRegister = async (e) => {
  e.preventDefault()
  setAuthError('')
  setAuthLoading(true)

  try {
    const response = await fetch(`${API_URL}/register/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: authUsername,
        email: authEmail,
        password: authPassword,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(
        Object.values(data).flat().join(' ')
      )
    }

    setShowRegister(false)
    setAuthPassword('')
    setAuthError('Account created! Please log in.')
  } catch (error) {
    setAuthError(error.message)
  } finally {
    setAuthLoading(false)
  }
}
const handleLogout = () => {
  localStorage.removeItem('studyBloomToken')
  localStorage.removeItem('studyBloomRefresh')
  setToken('')
  setIsLoggedIn(false)
  setAuthUsername('')
  setAuthPassword('')
  setActivePage('Dashboard')
}

useEffect(() => {
  localStorage.setItem('studyBloomTheme', theme)
}, [theme])

  useEffect(() => {
  async function fetchData() {
    try {
      const [
        subjectsResponse,
        assignmentsResponse,
        sessionsResponse,
        materialsResponse
      ] = await Promise.all([
        apiFetch('/subjects/'),
        apiFetch('/assignments/'),
        apiFetch('/study-sessions/'),
        apiFetch('/materials/'),
      ])

      if (
        !subjectsResponse.ok ||
        !assignmentsResponse.ok ||
        !sessionsResponse.ok ||
        !materialsResponse.ok
      ) {
        throw new Error('Failed to load data')
      }

      const subjectsData = await subjectsResponse.json()
      const assignmentsData = await assignmentsResponse.json()
      const sessionsData = await sessionsResponse.json()
      const materialsData = await materialsResponse.json()

      setSubjects(subjectsData)
      setAssignments(assignmentsData)
      setStudySessions(sessionsData)
      setMaterials(materialsData)

    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  fetchData()
}, [])
  async function addSubject(e) {
  e.preventDefault()

  if (!subjectName.trim()) return

  try {
    const response = await apiFetch('/subjects/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: subjectName,
        code: subjectCode || null,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to save subject')
    }

    const newSubject = await response.json()

    setSubjects(current => [...current, newSubject])
    setSubjectName('')
    setSubjectCode('')
    setShowForm(false)

  } catch (error) {
    console.error('Error saving subject:', error)
    alert('Could not save subject. Please try again.')
  }
}

  async function addAssignment(e) {
  e.preventDefault()

  if (!assignmentTitle.trim() || !assignmentSubject || !assignmentDate) return

  try {
    const response = await apiFetch('/assignments/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: assignmentTitle,
        subject: Number(assignmentSubject),
        due_date: assignmentDate,
        priority: assignmentPriority,
        completed: false,
      }),
    })

    if (!response.ok) {
  const errorDetails = await response.json()
  console.log('Assignment error:', errorDetails)
  throw new Error(JSON.stringify(errorDetails))
}

    const newAssignment = await response.json()
    const materialsData = await materialsResponse.json()

    setAssignments(current => [...current, newAssignment])
    setAssignmentTitle('')
    setAssignmentSubject('')
    setAssignmentDate('')
    setAssignmentPriority('Medium')
    setShowAssignmentForm(false)
    setMaterials(materialsData)

  } catch (error) {
    console.error('Error saving assignment:', error)
    alert('Could not save assignment.')
  }
}


  async function addStudySession(e) {
  e.preventDefault()

  if (!studyTitle.trim() || !studySubject || !studyDate || !studyTime) return

  try {
    const response = await apiFetch('/study-sessions/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: studyTitle,
        subject: Number(studySubject),
        date: studyDate,
        time: studyTime,
      }),
    })

    if (!response.ok) {
      const errorDetails = await response.json()
      console.log('Study session error:', errorDetails)
      throw new Error('Failed to save study session')
    }

    const newSession = await response.json()

    setStudySessions(current => [...current, newSession])
    setStudyTitle('')
    setStudySubject('')
    setStudyDate('')
    setStudyTime('')
    setShowStudyForm(false)

  } catch (error) {
    console.error('Error saving study session:', error)
    alert('Could not save study session.')
  }
}

async function deleteStudySession(id) {
  try {
    const response = await apiFetch(`/study-sessions/${id}/`, {
      method: 'DELETE',
    })

    if (!response.ok) throw new Error('Failed to delete session')

    setStudySessions(current => current.filter(item => item.id !== id))

  } catch (error) {
    console.error('Error deleting study session:', error)
    alert('Could not delete study session.')
  }
}

async function handleMaterialUpload(e) {
  const files = Array.from(e.target.files)

  for (const file of files) {
    try {
      const formData = new FormData()
      formData.append('title', file.name)
      formData.append('file', file)

      const response = await apiFetch('/materials/', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorDetails = await response.json()
        console.error('Upload error:', errorDetails)
        throw new Error('Upload failed')
      }

      const newMaterial = await response.json()

      setMaterials(current => [...current, newMaterial])

    } catch (error) {
      console.error('Error uploading material:', error)
      alert(`Could not upload ${file.name}`)
    }
  }

  e.target.value = ''
}

async function deleteMaterial(id) {
  try {
    const response = await apiFetch(`/materials/${id}/`, {
      method: 'DELETE',
    })

    if (!response.ok) throw new Error('Delete failed')

    setMaterials(current => current.filter(item => item.id !== id))

  } catch (error) {
    console.error('Error deleting material:', error)
    alert('Could not delete material.')
  }
}

  
async function sendMessage(e) {
  e.preventDefault()

  if (!userMessage.trim()) return

  const messageText = userMessage.trim()

  const newMessage = {
    id: Date.now(),
    text: messageText,
    sender: 'user'
  }

  setMessages(current => [...current, newMessage])
  setUserMessage('')

  try {
    const response = await apiFetch('/ai-chat/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: messageText,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'AI request failed')
    }

    setMessages(current => [
      ...current,
      {
        id: Date.now() + 1,
        text: data.message,
        sender: 'assistant'
      }
    ])

  } catch (error) {
    console.error('AI connection failed:', error)

    setMessages(current => [
      ...current,
      {
        id: Date.now() + 1,
        text: error.message || 'Sorry, something went wrong. Please try again.',
        sender: 'assistant'
      }
    ])
  }
}

  async function toggleAssignment(id) {
  const assignment = assignments.find(item => item.id === id)
  if (!assignment) return

  try {
    const response = await apiFetch(`/assignments/${id}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        completed: !assignment.completed,
      }),
    })

    if (!response.ok) throw new Error('Failed to update assignment')

    const updatedAssignment = await response.json()

    setAssignments(current =>
      current.map(item => item.id === id ? updatedAssignment : item)
    )

  } catch (error) {
    console.error('Error updating assignment:', error)
    alert('Could not update assignment.')
  }
}

async function deleteAssignment(id) {
  try {
    const response = await apiFetch(`/assignments/${id}/`, {
      method: 'DELETE',
    })

    if (!response.ok) throw new Error('Failed to delete assignment')

    setAssignments(current => current.filter(item => item.id !== id))

  } catch (error) {
    console.error('Error deleting assignment:', error)
    alert('Could not delete assignment.')
  }
}

  const menuItems = [
    'Dashboard',
    'My Subjects',
    'Assignments',
    'Study Planner',
    'Study Materials',
    'AI Assistant',
    'Progress'
  ]
  if (!isLoggedIn) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Study Bloom</h1>
        <p>
          {showRegister
            ? 'Create your account to get started.'
            : 'Welcome back! Sign in to continue.'}
        </p>

        <form onSubmit={showRegister ? handleRegister : handleLogin}>
          <label>Username</label>
          <input
            type="text"
            value={authUsername}
            onChange={(e) => setAuthUsername(e.target.value)}
            required
          />

          {showRegister && (
            <>
              <label>Email</label>
              <input
                type="email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                required
              />
            </>
          )}

          <label>Password</label>
          <input
            type="password"
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            required
            minLength={8}
          />

          {authError && <p className="auth-error">{authError}</p>}

          <button type="submit" disabled={authLoading}>
            {authLoading
              ? 'Please wait...'
              : showRegister
                ? 'Create Account'
                : 'Log In'}
          </button>
        </form>

        <p className="auth-switch">
          {showRegister
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setShowRegister(!showRegister)
              setAuthError('')
            }}
          >
            {showRegister ? 'Log In' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  )
}
  return (
    <div className="app" data-theme={theme}>

      <aside className="sidebar">
        <h2 className="logo">🌸 Study Bloom</h2>

        <p className="menu-title">WORKSPACE</p>

        <nav>
          {menuItems.map(item => (
            <button
              key={item}
              className={activePage === item ? 'nav-link active' : 'nav-link'}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>YOUR ACADEMIC SPACE</p>
          <span>One step at a time 🌷</span>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
  <span>My Workspace / {activePage}</span>

  <div className="topbar-actions">
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(current =>
        current === 'light' ? 'dark' : 'light'
      )}
    >
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>

<button
  type="button"
  className="logout-button"
  onClick={handleLogout}
>
  Log Out
</button>
  </div>
</header>

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome">
              <div>
                <p className="date">YOUR ACADEMIC SPACE</p>
                <h1>Welcome back! 🌷</h1>
                <p>Let's make today a productive one.</p>
              </div>

              <div className="quote">
                "Small progress is still progress."
              </div>
            </section>

            <section className="stats">
              <div className="stat-card">
                <p>Active Subjects</p>
                <h2>{subjects.length}</h2>
              </div>

              <div className="stat-card">
                <p>Pending Assignments</p>
                <h2>{assignments.filter(item => !item.completed).length}</h2>
              </div>

              <div className="stat-card">
                <p>Study Hours</p>
                <h2>0h</h2>
              </div>

              <div className="stat-card">
                <p>Tasks Completed</p>
                <h2>{assignments.filter(item => item.completed).length}</h2>
              </div>
            </section>

            <section className="dashboard-grid">
              <div className="panel">
                <div className="panel-heading">
                  <h3>Today's Priorities</h3>
                  <span>My tasks</span>
                </div>

                <div className="empty-state">
                  <h4>Your day starts here</h4>
                  <p>Your academic tasks will appear here.</p>
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <h3>Upcoming Deadlines</h3>
                  <span>View all</span>
                </div>

                <div className="empty-state">
                  <h4>Nothing due yet</h4>
                  <p>Your upcoming deadlines will appear here.</p>
                </div>
              </div>
            </section>

            <section className="panel ai-panel">
              <div>
                <p className="ai-label">YOUR LEARNING COMPANION</p>
                <h2>Need a little help studying?</h2>
                <p>Let AI help you understand, revise and prepare.</p>
              </div>

              <button onClick={() => setActivePage('AI Assistant')}>
                Explore AI Assistant ✨
              </button>
            </section>
          </>
        )}

        {activePage === 'My Subjects' && (
          <section className="subjects-page">

            <div className="page-heading">
              <div>
                <p className="date">YOUR LEARNING SPACE</p>
                <h1>My Subjects 📚</h1>
                <p>Keep all your academic subjects organised.</p>
              </div>

              <button onClick={() => setShowForm(!showForm)}>
                + Add Subject
              </button>
            </div>

            {showForm && (
              <form className="subject-form" onSubmit={addSubject}>
                <h3>Add a new subject</h3>

                <label>Subject name</label>
                <input
                  type="text"
                  placeholder="e.g. Scientific Computing"
                  value={subjectName}
                  onChange={e => setSubjectName(e.target.value)}
                  required
                />

                <label>Unit code (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. BIT2118"
                  value={subjectCode}
                  onChange={e => setSubjectCode(e.target.value)}
                />

                <div className="form-actions">
                  <button type="submit">Save Subject</button>
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {subjects.length === 0 ? (
              <div className="panel empty-subjects">
                <span>🌱</span>
                <h3>Your learning journey starts here</h3>
                <p>You haven't added any subjects yet.</p>
                <button onClick={() => setShowForm(true)}>
                  Add Your First Subject
                </button>
              </div>
            ) : (
              <div className="subject-grid">
                {subjects.map(subject => (
                  <div className="panel subject-card" key={subject.id}>
                    <span>📖</span>
                    <h3>{subject.name}</h3>
                    <p>{subject.code || 'No unit code added'}</p>
                    <button
                      className="delete-button"
                     onClick={async () => {
  try {
    const response = await apiFetch(`/subjects/${subject.id}/`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Failed to delete subject')
    }

    setSubjects(current =>
      current.filter(s => s.id !== subject.id)
    )
  } catch (error) {
    console.error('Error deleting subject:', error)
    alert('Could not remove subject. Please try again.')
  }
}}
>
                      Remove subject
                    </button>
                  </div>
                ))}
              </div>
            )}

          </section>
        )}

        {activePage === 'Assignments' && (
          <section className="subjects-page">

            <div className="page-heading">
              <div>
                <p className="date">STAY ON TOP OF YOUR WORK</p>
                <h1>My Assignments</h1>
                <p>Manage your coursework and deadlines.</p>
              </div>

              <button onClick={() => setShowAssignmentForm(!showAssignmentForm)}>
                + Add Assignment
              </button>
            </div>

            {subjects.length === 0 && (
              <div className="panel">
                <h3>First, add a subject</h3>
                <p>You need a subject before creating an assignment.</p>
                <button onClick={() => setActivePage('My Subjects')}>
                  Go to My Subjects
                </button>
              </div>
            )}

            {showAssignmentForm && subjects.length > 0 && (
              <form className="subject-form" onSubmit={addAssignment}>
                <h3>New Assignment</h3>

                <label>Assignment title</label>
                <input
                  value={assignmentTitle}
                  onChange={e => setAssignmentTitle(e.target.value)}
                  placeholder="e.g. Scientific Computing CAT"
                  required
                />

                <label>Subject</label>
                <select
                  value={assignmentSubject}
                  onChange={e => setAssignmentSubject(e.target.value)}
                  required
                >
                  <option value="">Select subject</option>
                  {subjects.map(subject => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name}
                    </option>
                  ))}
                </select>

                <label>Submission deadline</label>
                <input
                  type="date"
                  value={assignmentDate}
                  onChange={e => setAssignmentDate(e.target.value)}
                  required
                />

                <label>Priority</label>
                <select
                  value={assignmentPriority}
                  onChange={e => setAssignmentPriority(e.target.value)}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>

                <div className="form-actions">
                  <button type="submit">Save Assignment</button>
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setShowAssignmentForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="assignment-list">
              {assignments.map(item => (
                <div className="panel assignment-card" key={item.id}>
                  <div>
                    <h3 className={item.completed ? 'completed-task' : ''}>
                      {item.title}
                    </h3>
                    <p>{item.subject_name}</p>
                    <p>Due: {item.due_date}</p>
                    
                    <span className={`priority ${item.priority.toLowerCase()}`}>
                      {item.priority} priority
                    </span>
                  </div>

                  <div>
                    <button onClick={() => toggleAssignment(item.id)}>
                     {item.completed ? 'Reopen' : 'Mark Completed'}
                    </button>

  <button
    type="button"
    className="cancel-button"
    onClick={() => deleteAssignment(item.id)}
  >
    Delete
  </button>
</div>
                    
                  
                </div>
              ))}
            </div>

          </section>
        )}

        {activePage === 'Study Planner' && (
          <section className="subjects-page">
            <div className="page-heading">
              <div>
                <p className="date">PLAN YOUR STUDY TIME</p>
                <h1>Study Planner</h1>
                <p>Organise your study sessions and stay on track.</p>
              </div>

              <button onClick={() => setShowStudyForm(!showStudyForm)}>
                + Add Study Session
              </button>
            </div>

            {showStudyForm && (
              <form className="subject-form" onSubmit={addStudySession}>
                <h3>New Study Session</h3>

                <label>Session title</label>
                <input
                  value={studyTitle}
                  onChange={e => setStudyTitle(e.target.value)}
                  required
                />

                <label>Subject</label>
                <select
                  value={studySubject}
                  onChange={e => setStudySubject(e.target.value)}
                  required
                >
                  <option value="">Select subject</option>
                  {subjects.map(subject => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name}
                    </option>
                  ))}
                </select>

                <label>Study date</label>
                <input
                  type="date"
                  value={studyDate}
                  onChange={e => setStudyDate(e.target.value)}
                  required
                />

                <label>Study time</label>
                <input
                  type="time"
                  step="60"
                  value={studyTime}
                  onChange={e => setStudyTime(e.target.value)}
                  required
                />

                <div className="form-actions">
                  <button type="submit">Save Session</button>
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => setShowStudyForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {studySessions.length === 0 ? (
              <div className="panel">
                <h3>No study sessions yet</h3>
                <p>Your scheduled sessions will appear here.</p>
              </div>
            ) : (
              <div className="assignment-list">
                {studySessions.map(session => (
                  <div className="panel assignment-card" key={session.id}>
                    <div>
                      <h3>{session.title}</h3>
                      <p>{session.subject_name}</p>
                      <p>Date: {session.date}</p>
                      <p>Time: {session.time}</p>
                    </div>

                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => deleteStudySession(session.id)}
                  >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === 'Study Materials' && (
          <section className="subjects-page">
            <div className="page-heading">
              <div>
                <p className="date">YOUR LEARNING RESOURCES</p>
                <h1>Study Materials</h1>
                <p>Keep your lecture notes and learning resources organised.</p>
              </div>

              <label className="upload-button">
                + Upload Material
                <input
                 type="file"
                 accept=".pdf,.doc,.docx,.ppt,.pptx"
                 multiple
                 hidden
                 onChange={handleMaterialUpload}
               />
             </label>
            </div>

            {materials.length === 0 ? (
              <div className="panel">
                <h3>No materials uploaded yet</h3>
                <p>Your uploaded notes and documents will appear here.</p>
              </div>
            ) : (
              <div className="assignment-list">
                {materials.map(material => (
                  <div className="panel assignment-card" key={material.id}>
                    <div>
                     <h3>{material.title}</h3>

<div className="material-actions">
  <a
    className="open-material-button"
    href={
      material.file.startsWith('http')
        ? material.file
        : `http://127.0.0.1:8000${material.file}`
    }
    target="_blank"
    rel="noreferrer"
  >
    Open Material
  </a>

  <button
    type="button"
    className="cancel-button"
    onClick={() => deleteMaterial(material.id)}
  >
    Delete
  </button>
</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activePage === 'AI Assistant' && (
          <section className="subjects-page">
            <div className="page-heading">
              <div>
                <p className="date">YOUR LEARNING COMPANION</p>
                <h1>AI Study Assistant</h1>
                <p>Ask questions and get help with your studies.</p>
              </div>
            </div>

            <div className="panel chat-container">
              <div className="chat-messages">
                {messages.length === 0 && (
                  <div className="empty-state">
                    <h3>How can I help you study?</h3>
                    <p>Ask me to explain a concept or help you revise.</p>
                  </div>
                )}

                {messages.map(message => (
                  <div
                    key={message.id}
                    className={`chat-message ${message.sender}`}
                  >
                    {message.text}
                  </div>
                ))}
              </div>

              <form className="chat-form" onSubmit={sendMessage}>
                <input
                  type="text"
                  value={userMessage}
                  onChange={e => setUserMessage(e.target.value)}
                  placeholder="Ask your study question..."
                />

                <button type="submit">Send</button>
              </form>
            </div>
          </section>
        )}

        {activePage === 'Progress' && (
          <>
            <section className="welcome">
              <div>
                <p className="date">YOUR ACADEMIC JOURNEY</p>
                <h1>My Progress</h1>
                <p>Track your learning and celebrate your achievements.</p>
              </div>
            </section>

            <section className="stats">
              <div className="stat-card">
                <p>Total Assignments</p>
                <h2>{assignments.length}</h2>
              </div>

              <div className="stat-card">
                <p>Completed</p>
                <h2>{assignments.filter(item => item.completed).length}</h2>
              </div>

              <div className="stat-card">
                <p>Study Sessions</p>
                <h2>{studySessions.length}</h2>
              </div>

              <div className="stat-card">
                <p>Completion Rate</p>
                <h2>
                  {assignments.length === 0
                    ? 0
                    : Math.round(
                        (assignments.filter(item => item.completed).length /
                          assignments.length) * 100
                      )}%
                </h2>
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <h3>Subject Progress</h3>
                <span>{subjects.length} subjects</span>
              </div>

              {subjects.length === 0 ? (
                <div className="empty-state">
                  <h4>No subjects yet</h4>
                  <p>Add subjects to start tracking your progress.</p>
                </div>
              ) : (
                <div className="progress-list">
                  {subjects.map(subject => {
                    const subjectAssignments = assignments.filter(
                      item => Number(item.subject) === Number(subject.id)
                    )

                    const completed = subjectAssignments.filter(
                      item => item.completed
                    ).length

                    const percentage = subjectAssignments.length === 0
                      ? 0
                      : Math.round(
                          (completed / subjectAssignments.length) * 100
                        )

                    return (
                      <div className="progress-item" key={subject.id}>
                        <div className="progress-item-heading">
                          <strong>{subject.name}</strong>
                          <span>{completed}/{subjectAssignments.length} completed</span>
                        </div>

                        <div className="progress-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>

                        <p>{percentage}% complete</p>
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          </>
        )}


        {![
         'Dashboard',
         'My Subjects',
         'Assignments',
         'Study Planner',
         'Study Materials',
         'AI Assistant',
         'Progress'
        ].includes(activePage) && (
          <section className="panel coming-soon">
            <span>🌸</span>
            <h2>{activePage}</h2>
            <p>This section is coming soon.</p>
          </section>
        )}

      </main>
    </div>
  )
}

export default App
