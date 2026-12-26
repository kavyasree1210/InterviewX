
import { useEffect, useState } from 'react'

const basicQuestions = [
  'Tell me about yourself.',
  'What are your strengths and weaknesses?',
  'Why should we hire you?',
  'Where do you see yourself in five years?',
  'Why are you interested in this role?'
]

const roleQuestions = {
  'Frontend Developer': [
    'What is the difference between HTML, CSS and JavaScript?',
    'Explain the difference between let, const and var.',
    'What is the Virtual DOM in React?',
    'What are React hooks?',
    'How do you make a website responsive?'
  ],
  'Backend Developer': [
    'What is backend development?',
    'Explain REST API.',
    'What is the difference between SQL and NoSQL?',
    'What is authentication?',
    'How do you handle errors in a backend application?'
  ],
  'Full Stack Developer': [
    'What is full stack development?',
    'How does frontend communicate with backend?',
    'Explain the MVC architecture.',
    'What is API integration?',
    'How would you secure a full stack application?'
  ],
  'Data Analyst': [
    'What is data analysis?',
    'What is the difference between data cleaning and data transformation?',
    'Explain SQL joins.',
    'What is a KPI?',
    'How do you visualize data using Python?'
  ],
  'Data Scientist': [
    'What is data science?',
    'Explain supervised and unsupervised learning.',
    'What is overfitting?',
    'What is the purpose of feature engineering?',
    'How do you evaluate a machine learning model?'
  ],
  'Java Developer': [
    'What are the main features of Java?',
    'Explain object-oriented programming.',
    'What is the difference between an interface and an abstract class?',
    'What is exception handling?',
    'Explain the Java Collections Framework.'
  ],
  'Python Developer': [
    'What are the main features of Python?',
    'What are lists and tuples?',
    'Explain Python dictionaries.',
    'What are functions in Python?',
    'What is exception handling in Python?'
  ],
  'Software Tester': [
    'What is software testing?',
    'Explain the difference between manual and automation testing.',
    'What is a test case?',
    'What is regression testing?',
    'Explain the software testing life cycle.'
  ],
  'UI/UX Designer': [
    'What is the difference between UI and UX?',
    'What is wireframing?',
    'Explain the importance of user research.',
    'What is a prototype?',
    'How do you improve user experience?'
  ],
  'Cloud/DevOps Associate': [
    'What is cloud computing?',
    'Explain the difference between IaaS, PaaS and SaaS.',
    'What is DevOps?',
    'What is CI/CD?',
    'What is Docker?'
  ]
}

const roles = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Analyst',
  'Data Scientist',
  'Java Developer',
  'Python Developer',
  'Software Tester',
  'UI/UX Designer',
  'Cloud/DevOps Associate'
]

const roleIcons = {
  'Frontend Developer': '💻',
  'Backend Developer': '⚙️',
  'Full Stack Developer': '🌐',
  'Data Analyst': '📊',
  'Data Scientist': '🤖',
  'Java Developer': '☕',
  'Python Developer': '🐍',
  'Software Tester': '🧪',
  'UI/UX Designer': '🎨',
  'Cloud/DevOps Associate': '☁️'
}

const roleDescriptions = {
  'Frontend Developer': 'HTML, CSS, JavaScript, React',
  'Backend Developer': 'Node.js, APIs, Databases',
  'Full Stack Developer': 'Frontend, Backend, SQL',
  'Data Analyst': 'SQL, Python, Excel, Power BI',
  'Data Scientist': 'Python, Statistics, Machine Learning',
  'Java Developer': 'Java, OOP, Collections, SQL',
  'Python Developer': 'Python, OOP, Flask, APIs',
  'Software Tester': 'Testing, Selenium, Automation',
  'UI/UX Designer': 'Figma, Wireframes, User Research',
  'Cloud/DevOps Associate': 'AWS, Linux, Git, CI/CD'
}

const levels = ['Basic', 'Medium', 'High']

const levelDetails = {
  Basic: {
    icon: '🌱',
    title: 'Basic Level',
    subtitle: 'HR & Communication',
    description:
      'General HR questions commonly asked in fresher interviews.',
    button: 'Start Basic Interview →'
  },
  Medium: {
    icon: '🎯',
    title: 'Medium Level',
    subtitle: 'Projects & Experience',
    description:
      'Questions about projects, internships and practical experiences.',
    button: 'Start Medium Interview →'
  },
  High: {
    icon: '🚀',
    title: 'High Level',
    subtitle: 'Technical Knowledge',
    description:
      'Role-specific technical questions to test your knowledge.',
    button: 'Start High Interview →'
  }
}

export default function VoiceInterview({ onBack, onComplete }) {
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [answer, setAnswer] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isEvaluating, setIsEvaluating] = useState(false)
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')
  const [recognition, setRecognition] = useState(null)

  const questions =
    selectedLevel === 'Basic'
      ? basicQuestions
      : roleQuestions[selectedRole] || basicQuestions

  const question = questions[currentQuestion]

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel()
      if (recognition) recognition.abort()
    }
  }, [recognition])

  const speakQuestion = () => {
    if (!window.speechSynthesis) {
      setError('Speech playback is not supported in this browser.')
      return
    }

    window.speechSynthesis.cancel()

    const speech = new SpeechSynthesisUtterance(question)
    speech.lang = 'en-IN'
    speech.rate = 0.9

    speech.onstart = () => setIsSpeaking(true)
    speech.onend = () => setIsSpeaking(false)
    speech.onerror = () => setIsSpeaking(false)

    window.speechSynthesis.speak(speech)
  }

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setError(
        'Speech recognition is not supported in this browser. Please use Google Chrome.'
      )
      return
    }

    setError('')

    if (recognition) recognition.abort()

    const speechRecognition = new SpeechRecognition()
    speechRecognition.lang = 'en-IN'
    speechRecognition.continuous = true
    speechRecognition.interimResults = true

    let finalTranscript = ''

    speechRecognition.onresult = (event) => {
      let interimTranscript = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript

        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' '
        } else {
          interimTranscript += transcript
        }
      }

      setAnswer((finalTranscript + interimTranscript).trim())
    }

    speechRecognition.onerror = (event) => {
      setIsListening(false)

      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        setError('Microphone error: ' + event.error)
      }
    }

    speechRecognition.onend = () => {
      setIsListening(false)
    }

    setRecognition(speechRecognition)
    speechRecognition.start()
    setIsListening(true)
  }

  const stopListening = () => {
    if (recognition) recognition.stop()
    setIsListening(false)
  }

  const evaluateAnswers = async (finalAnswers) => {
    setIsEvaluating(true)
    setError('')

    try {
      const response = await fetch(
        'https://interviewx-backend-fdck.onrender.com/api/evaluate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            role: selectedRole,
            difficulty: selectedLevel,
            answers: questions.map((q, index) => ({
              question: q,
              answer: finalAnswers[index]
            }))
          })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'AI evaluation failed.')
      }

      setReport(data.feedback)

      if (onComplete) {
        onComplete(data.feedback.overallScore)
      }
    } catch (err) {
      setError(
        err.message ||
        'Unable to evaluate answers. Please check your backend server.'
      )
    } finally {
      setIsEvaluating(false)
    }
  }

  const handleNext = () => {
    if (!answer.trim()) {
      setError('Please speak or type your answer before continuing.')
      return
    }

    if (isListening) stopListening()

    const updatedAnswers = [...answers]
    updatedAnswers[currentQuestion] = answer.trim()

    setAnswers(updatedAnswers)
    setAnswer('')
    setError('')

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1)
    } else {
      evaluateAnswers(updatedAnswers)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion === 0) return

    if (isListening) stopListening()

    const previousIndex = currentQuestion - 1
    setCurrentQuestion(previousIndex)
    setAnswer(answers[previousIndex] || '')
    setError('')
  }

  const startInterview = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setAnswer('')
    setReport(null)
    setError('')
  }

  const cardStyle = {
    background: '#ffffff',
    borderRadius: '14px',
    padding: '22px',
    boxShadow: '0 3px 15px rgba(0,0,0,0.07)',
    marginBottom: '18px'
  }

  const buttonStyle = {
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    background: '#2563eb',
    color: 'white',
    cursor: 'pointer',
    fontWeight: '600'
  }

  // ROLE SELECTION SCREEN
  if (!selectedRole) {
    return (
      <div style={{
        padding: '30px',
        width: '100%',
        maxWidth: '1200px',
        margin: 'auto',
        boxSizing: 'border-box'
      }}>
        <button style={buttonStyle} onClick={onBack}>
          ← Back
        </button>

        <h1 style={{
          color: '#172554',
          fontSize: '30px',
          marginTop: '25px',
          marginBottom: '12px'
        }}>
          Choose Your Career Role
        </h1>

        <p style={{
          color: '#64748b',
          fontSize: '15px',
          lineHeight: '1.6',
          marginBottom: '25px'
        }}>
          Select the job role you are preparing for. We will customize
          your interview questions according to your selected role.
        </p>

        <style>
          {`
            .voice-role-grid {
              display: grid;
              grid-template-columns: repeat(4, minmax(0, 1fr));
              gap: 18px;
              width: 100%;
            }

            .voice-role-card {
              background: #ffffff;
              border: 1px solid #dbeafe;
              border-radius: 14px;
              padding: 20px;
              min-height: 125px;
              box-shadow: 0 3px 15px rgba(0,0,0,0.07);
              cursor: pointer;
              text-align: left;
              display: flex;
              flex-direction: column;
              align-items: flex-start;
              justify-content: flex-start;
              gap: 12px;
              transition: transform 0.2s, box-shadow 0.2s;
              width: 100%;
              box-sizing: border-box;
            }

            .voice-role-card:hover {
              transform: translateY(-4px);
              box-shadow: 0 7px 20px rgba(37,99,235,0.15);
              border-color: #2563eb;
            }

            .voice-role-title {
              display: flex;
              align-items: center;
              gap: 9px;
              color: #1e40af;
              font-size: 16px;
              font-weight: 700;
              line-height: 1.4;
            }

            .voice-role-icon {
              font-size: 25px;
              flex-shrink: 0;
            }

            .voice-role-description {
              color: #64748b;
              font-size: 13px;
              font-weight: 400;
              line-height: 1.5;
            }

            @media (max-width: 900px) {
              .voice-role-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
              }
            }

            @media (max-width: 550px) {
              .voice-role-grid {
                grid-template-columns: 1fr;
              }
            }
          `}
        </style>

        <div className="voice-role-grid">
          {roles.map((role) => (
            <button
              key={role}
              className="voice-role-card"
              onClick={() => setSelectedRole(role)}
            >
              <span className="voice-role-title">
                <span className="voice-role-icon">
                  {roleIcons[role]}
                </span>
                {role}
              </span>

              <span className="voice-role-description">
                {roleDescriptions[role]}
              </span>
            </button>
          ))}
        </div>

        <div style={{
          marginTop: '25px',
          padding: '16px',
          background: '#eff6ff',
          borderRadius: '12px',
          color: '#1e40af',
          lineHeight: '1.6'
        }}>
          <strong>💡 InterviewX Tip</strong>
          <p style={{ margin: '6px 0 0', fontSize: '14px' }}>
            Choose the career role that matches your interests and
            practice with role-specific interview questions.
          </p>
        </div>
      </div>
    )
  }

  // DIFFICULTY SELECTION SCREEN
  if (!selectedLevel) {
    return (
      <div style={{
        padding: '30px',
        maxWidth: '1000px',
        margin: 'auto'
      }}>
        <button
          style={buttonStyle}
          onClick={() => setSelectedRole('')}
        >
          ← Back
        </button>

        <p style={{
          color: '#2563eb',
          fontSize: '13px',
          fontWeight: '700',
          letterSpacing: '2px',
          marginTop: '30px'
        }}>
          SELECT INTERVIEW LEVEL
        </p>

        <h1 style={{
          fontSize: '32px',
          color: '#172554',
          marginBottom: '10px'
        }}>
          Choose Your Difficulty
        </h1>

        <p style={{
          color: '#64748b',
          marginBottom: '28px'
        }}>
          Selected Role: <strong style={{ color: '#1e40af' }}>
            {selectedRole}
          </strong>
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '20px'
        }}>
          {levels.map((level) => {
            const details = levelDetails[level]

            return (
              <div
                key={level}
                style={{
                  background: '#ffffff',
                  border: '1px solid #dbeafe',
                  borderRadius: '14px',
                  padding: '24px',
                  boxShadow: '0 3px 15px rgba(0,0,0,0.07)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '260px'
                }}
              >
                <div>
                  <div style={{
                    fontSize: '35px',
                    marginBottom: '14px'
                  }}>
                    {details.icon}
                  </div>

                  <h2 style={{
                    color: '#172554',
                    fontSize: '22px',
                    margin: '0 0 10px'
                  }}>
                    {details.title}
                  </h2>

                  <h4 style={{
                    color: '#2563eb',
                    fontSize: '14px',
                    margin: '0 0 12px'
                  }}>
                    {details.subtitle}
                  </h4>

                  <p style={{
                    color: '#64748b',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    marginBottom: '22px'
                  }}>
                    {details.description}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedLevel(level)
                    startInterview()
                  }}
                  style={{
                    ...buttonStyle,
                    width: '100%',
                    fontSize: '14px'
                  }}
                >
                  {details.button}
                </button>
              </div>
            )
          })}
        </div>

        <div style={{
          textAlign: 'center',
          marginTop: '30px'
        }}>
          <button
            style={{
              ...buttonStyle,
              background: '#64748b'
            }}
            onClick={onBack}
          >
            Exit Interview
          </button>
        </div>
      </div>
    )
  }

  // AI EVALUATION LOADING SCREEN
  if (isEvaluating) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h1>🤖 Evaluating Your Interview</h1>
        <p>Gemini AI is analysing your answers.</p>
        <p>Please wait...</p>
      </div>
    )
  }

  // INTERVIEW REPORT SCREEN
  if (report) {
    return (
      <div style={{ padding: '30px', maxWidth: '850px', margin: 'auto' }}>
        <h1>🎉 Voice Interview Report</h1>

        <div style={cardStyle}>
          <h2>Overall Score</h2>
          <h1 style={{ color: '#2563eb' }}>
            {report.overallScore}/100
          </h1>
          <p>{report.summary}</p>
        </div>

        <div style={cardStyle}>
          <h2>💪 Strengths</h2>
          {report.strengths?.map((item, index) => (
            <p key={index}>• {item}</p>
          ))}
        </div>

        <div style={cardStyle}>
          <h2>📈 Areas to Improve</h2>
          {report.areasToImprove?.map((item, index) => (
            <p key={index}>• {item}</p>
          ))}
        </div>

        <div style={cardStyle}>
          <h2>🗣️ Communication Feedback</h2>
          <p>{report.communicationFeedback}</p>
        </div>

        <div style={cardStyle}>
          <h2>💻 Technical Feedback</h2>
          <p>{report.technicalFeedback}</p>
        </div>

        <div style={cardStyle}>
          <h2>📝 Question-wise Feedback</h2>
          {report.questionFeedback?.map((item, index) => (
            <div key={index} style={{
              borderBottom: '1px solid #ddd',
              padding: '12px 0'
            }}>
              <h3>Question {index + 1}</h3>
              <p><strong>{item.question}</strong></p>
              <p>Score: {item.score}/100</p>
              <p><strong>What went well:</strong> {item.whatWentWell}</p>
              <p><strong>What was missing:</strong> {item.whatWasMissing}</p>
              <p><strong>Improved answer:</strong> {item.improvedAnswer}</p>
              <p><strong>Improvement tips:</strong> {item.improvementTips}</p>
            </div>
          ))}
        </div>

        <div style={cardStyle}>
          <h2>📅 Practice Plan</h2>
          {report.practicePlan?.map((item, index) => (
            <p key={index}>• {item}</p>
          ))}
        </div>

        <button
          style={buttonStyle}
          onClick={() => {
            setSelectedRole('')
            setSelectedLevel('')
            setReport(null)
            setAnswers([])
            setCurrentQuestion(0)
            setAnswer('')
          }}
        >
          Start Another Interview
        </button>
      </div>
    )
  }

  // VOICE INTERVIEW SCREEN
  return (
    <div style={{
      maxWidth: '850px',
      margin: 'auto',
      padding: '30px'
    }}>
      <button
        style={buttonStyle}
        onClick={() => {
          if (isListening) stopListening()
          setSelectedRole('')
          setSelectedLevel('')
          setCurrentQuestion(0)
          setAnswers([])
          setAnswer('')
        }}
      >
        ← Exit Interview
      </button>

      <h1>🎤 Voice Interview</h1>

      <div style={cardStyle}>
        <p><strong>Role:</strong> {selectedRole}</p>
        <p><strong>Difficulty:</strong> {selectedLevel}</p>
        <p><strong>Question:</strong> {currentQuestion + 1} of {questions.length}</p>

        <div style={{
          background: '#eff6ff',
          padding: '20px',
          borderRadius: '10px'
        }}>
          <h2>{question}</h2>

          <button style={buttonStyle} onClick={speakQuestion}>
            🔊 Read Question Aloud
          </button>

          {isSpeaking && <p>🔊 Speaking...</p>}
        </div>
      </div>

      <div style={cardStyle}>
        <h2>Your Answer</h2>

        <p>
          Click the microphone and speak your answer.
          You can also type or edit your answer below.
        </p>

        <textarea
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Your spoken answer will appear here..."
          rows={7}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '16px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            boxSizing: 'border-box',
            resize: 'vertical'
          }}
        />

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginTop: '15px'
        }}>
          {!isListening ? (
            <button
              style={{ ...buttonStyle, background: '#16a34a' }}
              onClick={startListening}
            >
              🎙️ Start Speaking
            </button>
          ) : (
            <button
              style={{ ...buttonStyle, background: '#dc2626' }}
              onClick={stopListening}
            >
              ⏹ Stop Recording
            </button>
          )}

          <button
            style={{ ...buttonStyle, background: '#64748b' }}
            onClick={() => setAnswer('')}
          >
            Clear Answer
          </button>
        </div>

        {isListening && (
          <p style={{ color: '#16a34a', fontWeight: 'bold' }}>
            🔴 Listening... Speak now.
          </p>
        )}

        {error && (
          <p style={{ color: '#dc2626' }}>{error}</p>
        )}
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: '12px'
      }}>
        <button
          style={{
            ...buttonStyle,
            background: '#64748b'
          }}
          disabled={currentQuestion === 0}
          onClick={handlePrevious}
        >
          ← Previous
        </button>

        <button
          style={buttonStyle}
          onClick={handleNext}
          disabled={isListening || isEvaluating}
        >
          {currentQuestion === questions.length - 1
            ? 'Submit Interview'
            : 'Next Question →'}
        </button>
      </div>
    </div>
  )
}
