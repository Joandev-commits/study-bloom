
import { useState } from 'react'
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

  function addSubject(e) {
    e.preventDefault()

    if (!subjectName.trim()) return

    const newSubject = {
      id: Date.now(),
      name: subjectName,
      code: subjectCode
    }

    setSubjects([...subjects, newSubject])
    setSubjectName('')
    setSubjectCode('')
    setShowForm(false)
  }

  function addAssignment(e) {
    e.preventDefault()

    if (!assignmentTitle.trim() || !assignmentSubject || !assignmentDate) return

    const newAssignment = {
      id: Date.now(),
      title: assignmentTitle,
      subject: assignmentSubject,
      dueDate: assignmentDate,
      priority: assignmentPriority,
      completed: false
    }

    setAssignments([...assignments, newAssignment])
    setAssignmentTitle('')
    setAssignmentSubject('')
    setAssignmentDate('')
    setAssignmentPriority('Medium')
    setShowAssignmentForm(false)
  }

  function addStudySession(e) {
    e.preventDefault()

    if (!studyTitle.trim() || !studySubject || !studyDate || !studyTime) return

    const newSession = {
      id: Date.now(),
      title: studyTitle,
      subject: studySubject,
      date: studyDate,
      time: studyTime
    }

    setStudySessions([...studySessions, newSession])

    setStudyTitle('')
    setStudySubject('')
    setStudyDate('')
    setStudyTime('')
    setShowStudyForm(false)
  }

  async function sendMessage(e) {
    e.preventDefault()

    if (!userMessage.trim()) return

    const newMessage = {
      id: Date.now(),
      text: userMessage,
      sender: 'user'
    }

    setMessages(current => [...current, newMessage])
    setUserMessage('')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/')

      if (!response.ok) {
        throw new Error('Backend request failed')
      }

      const data = await response.json()

      setMessages(current => [
        ...current,
        {
          id: Date.now() + 1,
          text: data.message,
          sender: 'assistant'
        }
      ])
    } catch (error) {
      console.error('Backend connection failed:', error)
    }
  }

  function toggleAssignment(id) {
    setAssignments(assignments.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ))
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

  return (
    <div className="app">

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
          <div className="profile">J</div>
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
                <span>📚</span>
                <p>Active Subjects</p>
                <h2>{subjects.length}</h2>
              </div>

              <div className="stat-card">
                <span>📝</span>
                <p>Pending Assignments</p>
                <h2>{assignments.filter(item => !item.completed).length}</h2>
              </div>

              <div className="stat-card">
                <span>⏰</span>
                <p>Study Hours</p>
                <h2>0h</h2>
              </div>

              <div className="stat-card">
                <span>✨</span>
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
                  <span>🌱</span>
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
                  <span>🌸</span>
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
                      onClick={() =>
                        setSubjects(subjects.filter(s => s.id !== subject.id))
                      }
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
                    <option key={subject.id} value={subject.name}>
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
                    <p>{item.subject}</p>
                    <p>Due: {item.dueDate}</p>
                    <span className={`priority ${item.priority.toLowerCase()}`}>
                      {item.priority} priority
                    </span>
                  </div>

                  <button onClick={() => toggleAssignment(item.id)}>
                    {item.completed ? 'Reopen' : 'Mark Completed'}
                  </button>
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
                    <option key={subject.id} value={subject.name}>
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
                      <p>{session.subject}</p>
                      <p>Date: {session.date}</p>
                      <p>Time: {session.time}</p>
                    </div>

                    <button
                      type="button"
                      className="cancel-button"
                      onClick={() => {
                        setStudySessions(current =>
                          current.filter(item => item.id !== session.id)
                        )
                      }}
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
                  onChange={e => {
                    const files = Array.from(e.target.files)

                    setMaterials(current => [
                      ...current,
                      ...files.map(file => ({
                        id: Date.now() + Math.random(),
                        name: file.name,
                        size: (file.size / 1024).toFixed(1)
                      }))
                    ])

                    e.target.value = ''
                  }}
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
                      <h3>{material.name}</h3>
                      <p>{material.size} KB</p>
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

        {![
          'Dashboard',
          'My Subjects',
          'Assignments',
          'Study Planner',
          'Study Materials',
          'AI Assistant'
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
