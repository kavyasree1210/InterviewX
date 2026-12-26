
import { useState } from 'react'

const basicQuestions = [
  'Tell me about yourself.',
  'What are your strengths and weaknesses?',
  'Why should we hire you as a fresher?',
  'Where do you see yourself in five years?',
  'How do you handle challenges and pressure?'
]

const roleQuestions = {
  'Frontend Developer': {
    medium: [
      'Explain a frontend project you have developed. What was your contribution?',
      'What challenges did you face while designing the user interface of your project?',
      'How did you make your website responsive for different screen sizes?',
      'Have you completed any internship or online training related to frontend development? What did you learn?',
      'Suppose a user reports that a button on your website is not working. How would you investigate and fix it?'
    ],
    high: [
      'What is the Virtual DOM in React, and how does it improve application performance?',
      'Explain the difference between useState and useEffect in React.',
      'What is the difference between let, const and var in JavaScript?',
      'How would you optimize a React application that takes too long to load?',
      'How do you fetch data from an API and handle loading and error states in React?'
    ]
  },

  'Backend Developer': {
    medium: [
      'Explain a backend project you have worked on and describe your responsibilities.',
      'How did you connect your project to a database?',
      'Describe a problem you faced while developing the server-side functionality of a project.',
      'Have you completed any backend development internship or training? What did you learn?',
      'How would you investigate an API that is not returning the expected response?'
    ],
    high: [
      'What is the difference between GET, POST, PUT and DELETE HTTP methods?',
      'Explain REST APIs and their important characteristics.',
      'What is middleware in Node.js, and why is it used?',
      'What is the difference between SQL and NoSQL databases?',
      'How would you implement authentication and authorization in a backend application?'
    ]
  },

  'Full Stack Developer': {
    medium: [
      'Explain a full-stack project you have developed and describe your role.',
      'How did you connect the frontend of your project with its backend?',
      'What difficulties did you face while integrating the frontend and backend?',
      'Have you completed any full-stack internship or training? What technologies did you use?',
      'How would you debug a situation where the frontend is not displaying data received from the backend?'
    ],
    high: [
      'Explain the complete request-response cycle in a full-stack web application.',
      'How do React and Node.js communicate with each other?',
      'What is CORS, and why is it important in web development?',
      'How would you design authentication for a full-stack application?',
      'What steps would you take to improve the performance of a full-stack application?'
    ]
  },

  'Data Analyst': {
    medium: [
      'Describe a data analysis project you have completed and explain its objective.',
      'How did you handle missing or duplicate values in your project dataset?',
      'Explain a situation where you used data to identify a useful insight.',
      'Have you completed any data analytics internship or certification? What tools did you use?',
      'How would you explain your analysis findings to someone without a technical background?'
    ],
    high: [
      'What is the difference between INNER JOIN, LEFT JOIN and RIGHT JOIN in SQL?',
      'How would you identify and handle missing values in a dataset using Python?',
      'What is the difference between a measure and a calculated column in Power BI?',
      'Explain the difference between a primary key and a foreign key.',
      'How would you create a dashboard to analyze monthly sales performance? Which KPIs would you include?'
    ]
  },

  'Data Scientist': {
    medium: [
      'Explain a machine learning or data science project you have worked on.',
      'How did you select the dataset and features for your project?',
      'What challenges did you face while cleaning and preparing your data?',
      'Have you completed any data science internship or training? What did you learn?',
      'How did you evaluate whether your project produced useful results?'
    ],
    high: [
      'Explain the difference between supervised and unsupervised learning.',
      'What is overfitting in machine learning, and how can you prevent it?',
      'Explain the difference between classification and regression.',
      'What is the purpose of splitting a dataset into training and testing sets?',
      'Explain precision, recall and F1-score in machine learning model evaluation.'
    ]
  },

  'Java Developer': {
    medium: [
      'Describe a project where you used Java and explain your contribution.',
      'How did you use object-oriented programming concepts in your project?',
      'What was the most difficult programming problem you solved using Java?',
      'Have you completed any Java development internship or training?',
      'How would you debug a Java program that produces an unexpected output?'
    ],
    high: [
      'Explain the four main principles of object-oriented programming in Java.',
      'What is the difference between method overloading and method overriding?',
      'Explain the difference between an ArrayList and a LinkedList.',
      'What is exception handling in Java? Explain try, catch and finally.',
      'What is the difference between JDK, JRE and JVM?'
    ]
  },

  'Python Developer': {
    medium: [
      'Explain a project you developed using Python and describe your contribution.',
      'Which Python libraries have you used in your projects, and why?',
      'Describe a challenging problem you solved using Python.',
      'Have you completed any Python internship or training? What did you learn?',
      'How would you debug a Python program that is producing an error?'
    ],
    high: [
      'What is the difference between a list, tuple, set and dictionary in Python?',
      'Explain the difference between == and is in Python.',
      'What are decorators in Python?',
      'What is the difference between shallow copy and deep copy?',
      'How do exception handling and file handling work in Python?'
    ]
  },

  'Software Tester': {
    medium: [
      'Describe a software testing project or practical testing exercise you have completed.',
      'How did you identify bugs while testing an application?',
      'Explain a situation where you found an unexpected result during testing.',
      'Have you completed any software testing internship or training?',
      'How would you test a login page before releasing it to users?'
    ],
    high: [
      'What is the difference between manual testing and automation testing?',
      'Explain the difference between verification and validation.',
      'What is the software testing life cycle (STLC)?',
      'What is the difference between severity and priority of a bug?',
      'What is Selenium, and how is it used in automation testing?'
    ]
  },

  'UI/UX Designer': {
    medium: [
      'Explain a UI/UX design project you have completed and your contribution.',
      'How did you decide the layout and colour scheme for your project?',
      'How did you collect or understand user requirements during your design process?',
      'Have you completed any UI/UX design internship or training?',
      'How would you improve the user experience of an application that users find difficult to navigate?'
    ],
    high: [
      'What is the difference between UI design and UX design?',
      'Explain wireframes, mockups and prototypes.',
      'What is user-centered design?',
      'How would you conduct usability testing for a mobile application?',
      'What is the importance of accessibility in interface design?'
    ]
  },

  'Cloud/DevOps Associate': {
    medium: [
      'Describe a project in which you used cloud platforms or deployment tools.',
      'Have you deployed any application to a cloud platform? Explain the process.',
      'What challenges did you face while setting up or configuring your development environment?',
      'Have you completed any cloud or DevOps internship or training?',
      'How would you investigate an application that works locally but fails after deployment?'
    ],
    high: [
      'What is cloud computing, and explain its main service models?',
      'What is the difference between IaaS, PaaS and SaaS?',
      'What is Docker, and why are containers useful?',
      'Explain the purpose of Git and version control.',
      'What is CI/CD, and how does it help in software development?'
    ]
  }
}

const roles = [
  { name: 'Frontend Developer', icon: '💻', skills: 'HTML, CSS, JavaScript, React' },
  { name: 'Backend Developer', icon: '⚙️', skills: 'Node.js, APIs, Databases' },
  { name: 'Full Stack Developer', icon: '🌐', skills: 'Frontend, Backend, SQL' },
  { name: 'Data Analyst', icon: '📊', skills: 'SQL, Python, Excel, Power BI' },
  { name: 'Data Scientist', icon: '🤖', skills: 'Python, Statistics, Machine Learning' },
  { name: 'Java Developer', icon: '☕', skills: 'Java, OOP, Collections, SQL' },
  { name: 'Python Developer', icon: '🐍', skills: 'Python, OOP, Flask, APIs' },
  { name: 'Software Tester', icon: '🧪', skills: 'Testing, Selenium, Automation' },
  { name: 'UI/UX Designer', icon: '🎨', skills: 'Figma, Wireframes, User Research' },
  { name: 'Cloud/DevOps Associate', icon: '☁️', skills: 'AWS, Linux, Git, CI/CD' }
]

const levels = [
  {
    id: 'basic',
    name: 'Basic',
    icon: '🌱',
    description: 'General HR questions commonly asked in fresher interviews.',
    color: '#279866',
    background: '#eaf8f0',
    detail: 'HR & Communication'
  },
  {
    id: 'medium',
    name: 'Medium',
    icon: '🎯',
    description: 'Questions about projects, internships and practical experiences.',
    color: '#c18432',
    background: '#fff5e8',
    detail: 'Projects & Experience'
  },
  {
    id: 'high',
    name: 'High',
    icon: '🚀',
    description: 'Role-specific technical questions to test your knowledge.',
    color: '#7854d9',
    background: '#f1edff',
    detail: 'Technical Knowledge'
  }
]

function TextInterview({ onBack, onComplete }) {
  const [selectedRole, setSelectedRole] = useState('')
  const [selectedLevel, setSelectedLevel] = useState('')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answer, setAnswer] = useState('')
  const [answers, setAnswers] = useState([])
  const [report, setReport] = useState(null)
  const [error, setError] = useState('')
  const [isEvaluating, setIsEvaluating] = useState(false)

  const questions = selectedLevel === 'basic'
    ? basicQuestions
    : selectedRole
      ? roleQuestions[selectedRole][selectedLevel] || []
      : []

  const activeLevel = levels.find(level => level.id === selectedLevel)

  const resetInterview = () => {
    setSelectedRole('')
    setSelectedLevel('')
    setCurrentQuestion(0)
    setAnswer('')
    setAnswers([])
    setReport(null)
    setError('')
    setIsEvaluating(false)
  }

  const startInterview = (level) => {
    setSelectedLevel(level)
    setCurrentQuestion(0)
    setAnswer('')
    setAnswers([])
    setReport(null)
    setError('')
    setIsEvaluating(false)
  }

  // Submit each answer and request Gemini evaluation after the final question.
  const handleNext = async () => {
    if (isEvaluating) return

    if (!answer.trim()) {
      setError('Please enter your answer before continuing.')
      return
    }

    const updatedAnswers = [...answers, answer.trim()]
    setError('')

    if (currentQuestion < questions.length - 1) {
      setAnswers(updatedAnswers)
      setAnswer('')
      setCurrentQuestion(previous => previous + 1)
      return
    }

    setIsEvaluating(true)

    try {
      const interviewAnswers = questions.map((question, index) => ({
        question,
        answer: updatedAnswers[index]
      }))

     const response = await fetch('https://interviewx-backend-fdck.onrender.com/api/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          role: selectedRole,
          difficulty: activeLevel.name,
          answers: interviewAnswers
        })
      })

      const data = await response.json()

      if (!response.ok || !data.success || !data.feedback) {
        throw new Error(data.message || 'AI evaluation failed.')
      }

      setAnswers(updatedAnswers)

      setReport({
        ...data.feedback,
        questions: [...questions],
        role: selectedRole,
        level: activeLevel.name,
        answers: updatedAnswers
      })

      if (onComplete) {
        onComplete(data.feedback.overallScore)
      }

    } catch (err) {
      console.error('Interview evaluation error:', err)
      setError(
        err.message || 'Unable to evaluate your interview. Please try again.'
      )
    } finally {
      setIsEvaluating(false)
    }
  }

  const buttonStyle = {
    padding: '12px 22px',
    background: '#7655df',
    color: 'white',
    border: 'none',
    borderRadius: '9px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '13px'
  }

  const containerStyle = {
    maxWidth: '1050px',
    margin: '25px auto',
    padding: '25px',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: '#302a49'
  }

  const cardStyle = {
    background: 'white',
    border: '1px solid #eeecf5',
    borderRadius: '16px',
    padding: '22px',
    boxShadow: '0 4px 15px #29244008'
  }

  // ROLE SELECTION SCREEN

  if (!selectedRole) {
    return (
      <div style={containerStyle}>
        <div style={{ marginBottom: '30px' }}>
          <p style={{
            color: '#8060df',
            fontSize: '11px',
            fontWeight: '800',
            letterSpacing: '2px'
          }}>
            INTERVIEW PREPARATION
          </p>

          <h1 style={{ fontSize: '29px', margin: '12px 0' }}>
            Choose Your Career Role
          </h1>

          <p style={{ color: '#9690a7', fontSize: '13px', lineHeight: '1.7' }}>
            Select the job role you are preparing for. We will customize
            your interview questions according to your selected role.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '17px'
        }}>
          {roles.map(role => (
            <button
              key={role.name}
              onClick={() => setSelectedRole(role.name)}
              style={{
                ...cardStyle,
                textAlign: 'left',
                cursor: 'pointer',
                transition: '0.2s ease',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px',
                color: '#302a49'
              }}
              onMouseOver={event => {
                event.currentTarget.style.borderColor = '#b7a4f4'
                event.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseOut={event => {
                event.currentTarget.style.borderColor = '#eeecf5'
                event.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <span style={{
                width: '45px',
                height: '45px',
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                borderRadius: '12px',
                background: '#f1edff',
                fontSize: '23px'
              }}>
                {role.icon}
              </span>

              <span>
                <strong style={{
                  display: 'block',
                  fontSize: '14px',
                  marginBottom: '8px'
                }}>
                  {role.name}
                </strong>

                <span style={{
                  display: 'block',
                  color: '#9992a8',
                  fontSize: '11px',
                  lineHeight: '1.6'
                }}>
                  {role.skills}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div style={{
          ...cardStyle,
          marginTop: '25px',
          background: '#f7f4ff',
          borderColor: '#e9e1ff'
        }}>
          <strong style={{ fontSize: '14px' }}>
            💡 InterviewX Tip
          </strong>
          <p style={{
            fontSize: '12px',
            color: '#817993',
            lineHeight: '1.8',
            marginTop: '8px'
          }}>
            All questions are designed for freshers. You can practice
            even if you have no internship or professional experience.
            Use academic projects, coursework and personal projects
            when answering.
          </p>
        </div>

        <button
          style={{ ...buttonStyle, background: '#64748b', marginTop: '25px' }}
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>
      </div>
    )
  }

  // DIFFICULTY SELECTION SCREEN

  if (!selectedLevel) {
    return (
      <div style={containerStyle}>
        <button
          onClick={() => setSelectedRole('')}
          style={{
            border: 'none',
            background: 'transparent',
            color: '#7956dc',
            cursor: 'pointer',
            fontWeight: '700',
            marginBottom: '22px',
            fontSize: '13px'
          }}
        >
          ← Change Role
        </button>

        <div style={{ marginBottom: '30px' }}>
          <p style={{
            color: '#8060df',
            fontSize: '11px',
            fontWeight: '800',
            letterSpacing: '2px'
          }}>
            SELECT INTERVIEW LEVEL
          </p>

          <h1 style={{ fontSize: '28px', margin: '12px 0' }}>
            Choose Your Difficulty
          </h1>

          <p style={{ color: '#9690a7', fontSize: '13px' }}>
            Selected Role: <strong style={{ color: '#7655df' }}>
              {selectedRole}
            </strong>
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '20px'
        }}>
          {levels.map(level => (
            <button
              key={level.id}
              onClick={() => startInterview(level.id)}
              style={{
                ...cardStyle,
                cursor: 'pointer',
                textAlign: 'left',
                borderTop: `4px solid ${level.color}`,
                transition: '0.2s ease'
              }}
              onMouseOver={event => {
                event.currentTarget.style.transform = 'translateY(-5px)'
                event.currentTarget.style.boxShadow = '0 12px 25px #7155d51a'
              }}
              onMouseOut={event => {
                event.currentTarget.style.transform = 'translateY(0)'
                event.currentTarget.style.boxShadow = '0 4px 15px #29244008'
              }}
            >
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '14px',
                display: 'grid',
                placeItems: 'center',
                background: level.background,
                fontSize: '25px',
                marginBottom: '20px'
              }}>
                {level.icon}
              </div>

              <h2 style={{
                fontSize: '20px',
                color: level.color,
                marginBottom: '8px'
              }}>
                {level.name} Level
              </h2>

              <p style={{
                color: '#9690a7',
                fontSize: '11px',
                fontWeight: '700',
                marginBottom: '13px'
              }}>
                {level.detail}
              </p>

              <p style={{
                color: '#817993',
                fontSize: '12px',
                lineHeight: '1.8',
                minHeight: '65px'
              }}>
                {level.description}
              </p>

              <div style={{
                marginTop: '18px',
                padding: '11px',
                textAlign: 'center',
                borderRadius: '8px',
                background: level.background,
                color: level.color,
                fontWeight: '750',
                fontSize: '12px'
              }}>
                Start {level.name} Interview →
              </div>
            </button>
          ))}
        </div>

        <button
          style={{ ...buttonStyle, background: '#64748b', marginTop: '25px' }}
          onClick={onBack}
        >
          Exit Interview
        </button>
      </div>
    )
  }

  // AI INTERVIEW PERFORMANCE REPORT

  if (report) {
    return (
      <div style={containerStyle}>
        <div style={{
          ...cardStyle,
          padding: '30px',
          textAlign: 'center',
          marginBottom: '25px'
        }}>
          <div style={{ fontSize: '42px' }}>🏆</div>

          <p style={{
            color: '#7956dc',
            fontWeight: '800',
            letterSpacing: '1.5px',
            fontSize: '11px',
            marginTop: '12px'
          }}>
            AI INTERVIEW COMPLETED
          </p>

          <h1 style={{ fontSize: '27px', margin: '12px 0' }}>
            Performance Report
          </h1>

          <p style={{ color: '#9690a7', fontSize: '12px' }}>
            {report.role} · {report.level} Level
          </p>

          <div style={{
            width: '145px',
            height: '145px',
            borderRadius: '50%',
            margin: '25px auto',
            background: `conic-gradient(#805ce9 ${report.overallScore}%, #eeeafd 0)`,
            display: 'grid',
            placeItems: 'center'
          }}>
            <div style={{
              width: '117px',
              height: '117px',
              borderRadius: '50%',
              background: 'white',
              display: 'grid',
              placeContent: 'center'
            }}>
              <strong style={{ fontSize: '31px', color: '#7655df' }}>
                {report.overallScore}%
              </strong>
              <span style={{ fontSize: '10px', color: '#9992a8' }}>
                AI Score
              </span>
            </div>
          </div>

          <p style={{
            fontSize: '13px',
            color: '#817993',
            lineHeight: '1.8'
          }}>
            {report.summary}
          </p>
        </div>

        {/* STRENGTHS */}

        <div style={{ ...cardStyle, marginBottom: '18px' }}>
          <h2 style={{ fontSize: '18px', color: '#279866' }}>
            💪 Your Strengths
          </h2>

          {report.strengths?.map((item, index) => (
            <p key={index} style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: '#817993'
            }}>
              ✓ {item}
            </p>
          ))}
        </div>

        {/* AREAS TO IMPROVE */}

        <div style={{ ...cardStyle, marginBottom: '18px' }}>
          <h2 style={{ fontSize: '18px', color: '#c18432' }}>
            📈 Areas to Improve
          </h2>

          {report.areasToImprove?.map((item, index) => (
            <p key={index} style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: '#817993'
            }}>
              • {item}
            </p>
          ))}
        </div>

        {/* TECHNICAL FEEDBACK */}

        <div style={{ ...cardStyle, marginBottom: '18px' }}>
          <h2 style={{ fontSize: '18px' }}>
            💻 Technical Feedback
          </h2>

          <p style={{
            fontSize: '13px',
            lineHeight: '1.9',
            color: '#817993'
          }}>
            {report.technicalFeedback}
          </p>
        </div>

        {/* COMMUNICATION FEEDBACK */}

        <div style={{ ...cardStyle, marginBottom: '18px' }}>
          <h2 style={{ fontSize: '18px' }}>
            🗣️ Communication Feedback
          </h2>

          <p style={{
            fontSize: '13px',
            lineHeight: '1.9',
            color: '#817993'
          }}>
            {report.communicationFeedback}
          </p>
        </div>

        {/* QUESTION-WISE FEEDBACK */}

        <h2 style={{ fontSize: '19px', margin: '25px 0 17px' }}>
          Question-wise AI Evaluation
        </h2>

        {report.questionFeedback?.map((item, index) => (
          <div key={index} style={{
            ...cardStyle,
            marginBottom: '15px'
          }}>
            <p style={{
              color: '#8060df',
              fontWeight: '800',
              fontSize: '11px'
            }}>
              QUESTION {index + 1} · SCORE: {item.score}/100
            </p>

            <h3 style={{
              fontSize: '14px',
              lineHeight: '1.7',
              margin: '12px 0'
            }}>
              {item.question}
            </h3>

            <p style={{
              fontSize: '12px',
              lineHeight: '1.8',
              color: '#279866'
            }}>
              <strong>What went well:</strong> {item.whatWentWell}
            </p>

            <p style={{
              fontSize: '12px',
              lineHeight: '1.8',
              color: '#c18432'
            }}>
              <strong>What was missing:</strong> {item.whatWasMissing}
            </p>

            <div style={{
              background: '#f7f4ff',
              padding: '15px',
              borderRadius: '10px',
              marginTop: '14px'
            }}>
              <strong style={{ fontSize: '12px' }}>
                ✨ Improved Sample Answer
              </strong>

              <p style={{
                fontSize: '12px',
                lineHeight: '1.9',
                color: '#655d78',
                marginTop: '8px',
                whiteSpace: 'pre-wrap'
              }}>
                {item.improvedAnswer}
              </p>
            </div>

            <strong style={{
              display: 'block',
              fontSize: '12px',
              marginTop: '15px'
            }}>
              Improvement Tips
            </strong>

            {item.improvementTips?.map((tip, tipIndex) => (
              <p key={tipIndex} style={{
                fontSize: '12px',
                color: '#817993',
                lineHeight: '1.8'
              }}>
                • {tip}
              </p>
            ))}
          </div>
        ))}

        {/* PERSONALIZED PRACTICE PLAN */}

        <div style={{
          ...cardStyle,
          background: '#f7f4ff',
          borderColor: '#e9e1ff',
          marginTop: '20px'
        }}>
          <h2 style={{ fontSize: '18px' }}>
            🎯 Your Personal Improvement Plan
          </h2>

          {report.practicePlan?.map((item, index) => (
            <p key={index} style={{
              fontSize: '13px',
              lineHeight: '1.8',
              color: '#817993'
            }}>
              {index + 1}. {item}
            </p>
          ))}
        </div>

        {/* NAVIGATION BUTTONS */}

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginTop: '25px'
        }}>
          <button
            style={buttonStyle}
            onClick={() => startInterview(selectedLevel)}
          >
            Practice Again ↻
          </button>

          <button
            style={{ ...buttonStyle, background: '#64748b' }}
            onClick={resetInterview}
          >
            Choose Another Role
          </button>

          <button
            style={{ ...buttonStyle, background: '#64748b' }}
            onClick={onBack}
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    )
  }

  // ACTIVE INTERVIEW SCREEN

  return (
    <div style={containerStyle}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '15px',
        alignItems: 'center',
        marginBottom: '25px'
      }}>
        <div>
          <p style={{
            color: '#8060df',
            fontSize: '10px',
            fontWeight: '800',
            letterSpacing: '1.5px'
          }}>
            LIVE PRACTICE SESSION
          </p>

          <h1 style={{ fontSize: '25px', marginTop: '8px' }}>
            {selectedRole} Interview
          </h1>
        </div>

        <div style={{
          padding: '10px 15px',
          borderRadius: '10px',
          background: activeLevel.background,
          color: activeLevel.color,
          fontWeight: '750',
          fontSize: '12px'
        }}>
          {activeLevel.icon} {activeLevel.name} Level
        </div>
      </div>

      <div style={{
        ...cardStyle,
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '10px',
          marginBottom: '12px',
          fontSize: '12px'
        }}>
          <strong>Interview Progress</strong>
          <strong style={{ color: '#7655df' }}>
            Question {currentQuestion + 1} of {questions.length}
          </strong>
        </div>

        <div style={{
          height: '9px',
          background: '#eeeafd',
          borderRadius: '20px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            height: '100%',
            background: '#805ce9',
            borderRadius: '20px',
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      <div style={{
        ...cardStyle,
        padding: '30px'
      }}>
        <p style={{
          color: activeLevel.color,
          fontSize: '10px',
          fontWeight: '800',
          letterSpacing: '1.5px'
        }}>
          {activeLevel.detail.toUpperCase()}
        </p>

        <h2 style={{
          fontSize: '21px',
          lineHeight: '1.6',
          margin: '17px 0 25px'
        }}>
          {questions[currentQuestion]}
        </h2>

        <label style={{
          display: 'block',
          fontSize: '12px',
          fontWeight: '750',
          marginBottom: '10px'
        }}>
          Your Answer
        </label>

        <textarea
          value={answer}
          disabled={isEvaluating}
          onChange={event => {
            setAnswer(event.target.value)
            setError('')
          }}
          placeholder="Type your answer here. Explain your thoughts clearly and provide examples wherever possible..."
          rows={9}
          style={{
            width: '100%',
            padding: '17px',
            fontFamily: 'inherit',
            fontSize: '13px',
            lineHeight: '1.8',
            border: '1px solid #e6e1f0',
            borderRadius: '11px',
            outline: 'none',
            resize: 'vertical',
            boxSizing: 'border-box',
            background: '#fcfbff',
            color: '#302a49'
          }}
          onFocus={event => {
            event.target.style.borderColor = '#9273e8'
          }}
          onBlur={event => {
            event.target.style.borderColor = '#e6e1f0'
          }}
        />

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          marginTop: '10px',
          color: '#aaa4b5',
          fontSize: '10px'
        }}>
          <span>Tip: Give clear and detailed answers.</span>
          <span>
            {answer.trim() ? answer.trim().split(/\s+/).length : 0} words
          </span>
        </div>

        {error && (
          <p style={{
            color: '#d34f60',
            fontSize: '12px',
            marginTop: '13px'
          }}>
            {error}
          </p>
        )}

        {isEvaluating && (
          <p style={{
            color: '#7655df',
            fontSize: '13px',
            marginTop: '15px',
            fontWeight: '700'
          }}>
            🤖 InterviewX AI is analyzing your answers. Please wait...
          </p>
        )}

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginTop: '25px'
        }}>
          <button
            style={{
              ...buttonStyle,
              opacity: isEvaluating ? 0.65 : 1,
              cursor: isEvaluating ? 'not-allowed' : 'pointer'
            }}
            onClick={handleNext}
            disabled={isEvaluating}
          >
            {isEvaluating
              ? '🤖 Gemini is evaluating...'
              : currentQuestion === questions.length - 1
                ? 'Submit Interview ✓'
                : 'Next Question →'}
          </button>

          <button
            style={{
              ...buttonStyle,
              background: '#64748b',
              opacity: isEvaluating ? 0.65 : 1
            }}
            disabled={isEvaluating}
            onClick={() => {
              setSelectedLevel('')
              setCurrentQuestion(0)
              setAnswer('')
              setAnswers([])
              setError('')
            }}
          >
            Change Level
          </button>

          <button
            style={{
              ...buttonStyle,
              background: '#fff0f1',
              color: '#d45e69',
              opacity: isEvaluating ? 0.65 : 1
            }}
            disabled={isEvaluating}
            onClick={onBack}
          >
            Exit Interview
          </button>
        </div>
      </div>
    </div>
  )
}

export default TextInterview
