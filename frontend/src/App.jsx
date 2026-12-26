
import { useState, useEffect } from 'react'
import './App.css'
import TextInterview from './Components/TextInterview'
import VoiceInterview from '../VoiceInterview'
import Login from './Components/Login'

const questionBank = {
  'Frontend Developer': {
    Basic: [
      { q: 'What is HTML?', a: 'HTML stands for HyperText Markup Language. It is used to create the structure of web pages.' },
      { q: 'What is CSS?', a: 'CSS stands for Cascading Style Sheets. It is used to style and design web pages.' },
      { q: 'What is JavaScript?', a: 'JavaScript is a programming language used to make web pages interactive.' },
      { q: 'What is the DOM?', a: 'DOM stands for Document Object Model. It represents an HTML document as a tree of objects.' },
      { q: 'What is responsive web design?', a: 'Responsive web design makes websites adapt to different screen sizes and devices.' }
    ],
    Medium: [
      { q: 'What is the difference between Flexbox and Grid?', a: 'Flexbox is mainly used for one-dimensional layouts, while Grid is used for two-dimensional layouts.' },
      { q: 'Explain the CSS box model.', a: 'The box model consists of content, padding, border and margin.' },
      { q: 'What are React hooks?', a: 'React hooks are functions that allow functional components to use state and other React features.' },
      { q: 'What is event bubbling?', a: 'Event bubbling is the process in which an event moves from the target element upward through its parent elements.' },
      { q: 'What is the difference between localStorage and sessionStorage?', a: 'localStorage persists data until removed, while sessionStorage stores data for the current browser session.' }
    ],
    High: [
      { q: 'Explain React virtual DOM.', a: 'The virtual DOM is a lightweight representation of the actual DOM. React compares changes and updates the necessary elements.' },
      { q: 'How can you optimize React performance?', a: 'Use memoization, React.memo, useMemo, useCallback, lazy loading and efficient component structures.' },
      { q: 'What is code splitting?', a: 'Code splitting divides an application bundle into smaller parts that can be loaded when required.' },
      { q: 'Explain controlled and uncontrolled components.', a: 'Controlled components manage form values through React state. Uncontrolled components manage values through the DOM.' },
      { q: 'What is the purpose of React reconciliation?', a: 'Reconciliation is the process React uses to compare virtual DOM changes and update the actual DOM efficiently.' }
    ]
  },
  'Backend Developer': {
    Basic: [
      { q: 'What is backend development?', a: 'Backend development handles server-side logic, databases and application functionality.' },
      { q: 'What is an API?', a: 'An API allows different software applications to communicate with each other.' },
      { q: 'What is a database?', a: 'A database is an organized collection of information that can be stored and retrieved.' },
      { q: 'What is HTTP?', a: 'HTTP stands for HyperText Transfer Protocol. It is used for communication between clients and servers.' },
      { q: 'What is Node.js?', a: 'Node.js is a JavaScript runtime environment used to execute JavaScript outside a browser.' }
    ],
    Medium: [
      { q: 'What is REST API?', a: 'REST is an architectural style for designing web services using HTTP methods.' },
      { q: 'Explain GET and POST methods.', a: 'GET retrieves data from a server, while POST sends data to a server.' },
      { q: 'What is middleware in Express?', a: 'Middleware is a function that executes during the request-response cycle and can access request and response objects.' },
      { q: 'What is database normalization?', a: 'Normalization organizes database tables to reduce data duplication and improve consistency.' },
      { q: 'What is authentication?', a: 'Authentication verifies the identity of a user before granting access.' }
    ],
    High: [
      { q: 'Explain JWT authentication.', a: 'JWT is a token-based authentication method that securely transfers user information between parties.' },
      { q: 'How do you handle API errors?', a: 'Use proper status codes, centralized error middleware, validation and meaningful error messages.' },
      { q: 'What is database indexing?', a: 'Indexing improves data retrieval speed by creating an efficient lookup structure.' },
      { q: 'Explain scalability in backend systems.', a: 'Scalability is the ability of a system to handle increased workloads by adding resources.' },
      { q: 'What is rate limiting?', a: 'Rate limiting restricts the number of requests a client can make within a specific period.' }
    ]
  },
  'Full Stack Developer': {
    Basic: [
      { q: 'What is full stack development?', a: 'Full stack development involves working on both frontend and backend parts of an application.' },
      { q: 'What is frontend development?', a: 'Frontend development focuses on the user interface and user experience.' },
      { q: 'What is backend development?', a: 'Backend development handles server logic, databases and APIs.' },
      { q: 'What is a database?', a: 'A database stores and organizes application data.' },
      { q: 'What is the client-server architecture?', a: 'It is a model in which a client requests services and a server processes those requests.' }
    ],
    Medium: [
      { q: 'Explain the MERN stack.', a: 'MERN consists of MongoDB, Express.js, React.js and Node.js.' },
      { q: 'How does frontend communicate with backend?', a: 'The frontend communicates with the backend through HTTP requests and APIs.' },
      { q: 'What is CRUD?', a: 'CRUD stands for Create, Read, Update and Delete.' },
      { q: 'What is CORS?', a: 'CORS stands for Cross-Origin Resource Sharing. It controls requests between different origins.' },
      { q: 'What is state management?', a: 'State management handles application data that changes during user interaction.' }
    ],
    High: [
      { q: 'How would you design a scalable web application?', a: 'Use modular architecture, efficient databases, caching, load balancing and scalable infrastructure.' },
      { q: 'How do you secure a full stack application?', a: 'Use authentication, authorization, input validation, HTTPS and secure database access.' },
      { q: 'Explain server-side rendering.', a: 'Server-side rendering generates page HTML on the server before sending it to the browser.' },
      { q: 'What is caching?', a: 'Caching stores frequently used data temporarily to improve application performance.' },
      { q: 'How would you debug a full stack application?', a: 'Inspect frontend errors, API requests, backend logs and database operations systematically.' }
    ]
  },
  'Data Analyst': {
    Basic: [
      { q: 'What is data analysis?', a: 'Data analysis is the process of examining data to discover useful information and conclusions.' },
      { q: 'What is Microsoft Excel?', a: 'Excel is a spreadsheet application used for organizing, calculating and analyzing data.' },
      { q: 'What is a KPI?', a: 'KPI stands for Key Performance Indicator. It measures progress toward a business objective.' },
      { q: 'What is a dashboard?', a: 'A dashboard displays important information and metrics in a visual format.' },
      { q: 'What is data visualization?', a: 'Data visualization represents information using charts, graphs and other visual elements.' }
    ],
    Medium: [
      { q: 'What is data cleaning?', a: 'Data cleaning identifies and corrects missing, duplicate or inaccurate data.' },
      { q: 'What is SQL?', a: 'SQL stands for Structured Query Language. It is used to manage and retrieve relational database data.' },
      { q: 'What is the difference between mean and median?', a: 'Mean is the average of values, while median is the middle value after sorting.' },
      { q: 'What is Power BI?', a: 'Power BI is a business intelligence tool used to analyze and visualize data.' },
      { q: 'What is correlation?', a: 'Correlation measures the relationship between two variables.' }
    ],
    High: [
      { q: 'How do you handle missing data?', a: 'Analyze the missing values and use deletion, imputation or suitable statistical methods.' },
      { q: 'Explain exploratory data analysis.', a: 'EDA involves examining datasets using statistics and visualizations to identify patterns and relationships.' },
      { q: 'What is a window function in SQL?', a: 'A window function performs calculations across related rows without combining them into a single result row.' },
      { q: 'How do you identify outliers?', a: 'Outliers can be identified using box plots, the IQR method and statistical techniques.' },
      { q: 'How would you communicate analytical findings?', a: 'Use clear visualizations, meaningful KPIs and simple explanations connected to business objectives.' }
    ]
  },
  'Data Scientist': {
    Basic: [
      { q: 'What is data science?', a: 'Data science combines statistics, programming and domain knowledge to extract insights from data.' },
      { q: 'What is machine learning?', a: 'Machine learning enables computers to learn patterns from data and make predictions.' },
      { q: 'What is a dataset?', a: 'A dataset is a collection of related data organized for analysis.' },
      { q: 'What is Python used for in data science?', a: 'Python is used for data processing, visualization, statistical analysis and machine learning.' },
      { q: 'What is a variable?', a: 'A variable is a named storage location used to hold a value.' }
    ],
    Medium: [
      { q: 'Explain supervised learning.', a: 'Supervised learning trains a model using labeled data to predict outcomes.' },
      { q: 'What is overfitting?', a: 'Overfitting occurs when a model learns training data too closely and performs poorly on unseen data.' },
      { q: 'What is train-test splitting?', a: 'It divides a dataset into training data and testing data to evaluate model performance.' },
      { q: 'What is classification?', a: 'Classification is a machine learning task that predicts categories or classes.' },
      { q: 'What is regression?', a: 'Regression predicts continuous numerical values based on input features.' }
    ],
    High: [
      { q: 'Explain bias-variance tradeoff.', a: 'It describes the balance between a model being too simple and too sensitive to training data.' },
      { q: 'What is cross-validation?', a: 'Cross-validation evaluates model performance by training and testing across different data splits.' },
      { q: 'How do you handle imbalanced datasets?', a: 'Use resampling, class weights, suitable metrics and appropriate model techniques.' },
      { q: 'What is feature engineering?', a: 'Feature engineering creates or transforms input variables to improve model performance.' },
      { q: 'Explain precision and recall.', a: 'Precision measures how many positive predictions are correct, while recall measures how many actual positives are identified.' }
    ]
  },
  'Java Developer': {
    Basic: [
      { q: 'What is Java?', a: 'Java is an object-oriented programming language used to develop applications.' },
      { q: 'What is JVM?', a: 'JVM stands for Java Virtual Machine. It executes Java bytecode.' },
      { q: 'What is a class?', a: 'A class is a blueprint used to create objects.' },
      { q: 'What is an object?', a: 'An object is an instance of a class containing data and behavior.' },
      { q: 'What is inheritance?', a: 'Inheritance allows one class to acquire properties and methods of another class.' }
    ],
    Medium: [
      { q: 'Explain method overloading.', a: 'Method overloading allows multiple methods with the same name but different parameter lists.' },
      { q: 'What is exception handling?', a: 'Exception handling manages runtime errors using try, catch, finally and related keywords.' },
      { q: 'Difference between ArrayList and LinkedList?', a: 'ArrayList uses a dynamic array, while LinkedList uses linked nodes.' },
      { q: 'What is an interface?', a: 'An interface defines a contract that implementing classes must follow.' },
      { q: 'What is encapsulation?', a: 'Encapsulation combines data and methods while controlling access to internal data.' }
    ],
    High: [
      { q: 'Explain multithreading in Java.', a: 'Multithreading allows multiple threads to execute concurrently within a program.' },
      { q: 'What is garbage collection?', a: 'Garbage collection automatically reclaims memory occupied by objects that are no longer needed.' },
      { q: 'Explain HashMap internally.', a: 'HashMap stores key-value pairs using hashing and handles collisions through its internal bucket structure.' },
      { q: 'What is synchronization?', a: 'Synchronization controls access to shared resources to prevent thread interference.' },
      { q: 'What is the difference between checked and unchecked exceptions?', a: 'Checked exceptions are verified at compile time, while unchecked exceptions occur at runtime.' }
    ]
  },
  'Python Developer': {
    Basic: [
      { q: 'What is Python?', a: 'Python is a high-level, interpreted programming language known for its simple syntax.' },
      { q: 'What is a list?', a: 'A list is an ordered, mutable collection of elements in Python.' },
      { q: 'What is a dictionary?', a: 'A dictionary stores data in key-value pairs.' },
      { q: 'What is indentation?', a: 'Indentation defines code blocks in Python.' },
      { q: 'What is a function?', a: 'A function is a reusable block of code that performs a specific task.' }
    ],
    Medium: [
      { q: 'What is the difference between a list and a tuple?', a: 'Lists are mutable, whereas tuples are immutable.' },
      { q: 'What are Python decorators?', a: 'Decorators modify or extend the behavior of functions without changing their original code.' },
      { q: 'What is exception handling in Python?', a: 'It manages runtime errors using try, except, else and finally blocks.' },
      { q: 'What is a lambda function?', a: 'A lambda is a small anonymous function written using the lambda keyword.' },
      { q: 'What are Python modules?', a: 'Modules are Python files containing reusable code such as functions and classes.' }
    ],
    High: [
      { q: 'Explain Python generators.', a: 'Generators produce values one at a time using yield, helping save memory.' },
      { q: 'What is the GIL?', a: 'GIL stands for Global Interpreter Lock. It controls execution of Python bytecode in standard CPython builds.' },
      { q: 'What is the difference between deep copy and shallow copy?', a: 'A shallow copy shares references to nested objects, while a deep copy recursively copies them.' },
      { q: 'Explain Python memory management.', a: 'Python manages memory through object allocation, reference counting and garbage collection.' },
      { q: 'What are list comprehensions?', a: 'List comprehensions provide a concise way to create lists from iterable objects.' }
    ]
  },
  'Software Tester': {
    Basic: [
      { q: 'What is software testing?', a: 'Software testing checks whether an application works as expected and identifies defects.' },
      { q: 'What is a bug?', a: 'A bug is an error or defect that causes software to behave incorrectly.' },
      { q: 'What is manual testing?', a: 'Manual testing involves checking software features without using automated test scripts.' },
      { q: 'What is a test case?', a: 'A test case contains steps, inputs and expected results used to verify functionality.' },
      { q: 'What is debugging?', a: 'Debugging is the process of identifying and fixing errors in software.' }
    ],
    Medium: [
      { q: 'Explain regression testing.', a: 'Regression testing checks whether new changes have affected existing functionality.' },
      { q: 'What is smoke testing?', a: 'Smoke testing checks whether the major functions of a build work.' },
      { q: 'Difference between verification and validation?', a: 'Verification checks whether the product is built correctly, while validation checks whether the correct product is built.' },
      { q: 'What is black box testing?', a: 'Black box testing checks functionality without examining internal code.' },
      { q: 'What is boundary value analysis?', a: 'It tests values at the boundaries of input ranges where defects commonly occur.' }
    ],
    High: [
      { q: 'Explain test automation frameworks.', a: 'Automation frameworks provide reusable structures, tools and guidelines for executing automated tests.' },
      { q: 'What is API testing?', a: 'API testing verifies endpoints, responses, status codes, data and application behavior.' },
      { q: 'What is load testing?', a: 'Load testing evaluates system performance under expected user traffic.' },
      { q: 'How do you prioritize defects?', a: 'Prioritize defects based on severity, business impact, frequency and urgency.' },
      { q: 'Explain continuous testing.', a: 'Continuous testing executes automated tests throughout the software delivery pipeline.' }
    ]
  },
  'UI/UX Designer': {
    Basic: [
      { q: 'What is UI design?', a: 'UI design focuses on the visual elements and interactive components of an application.' },
      { q: 'What is UX design?', a: 'UX design focuses on the overall experience a user has while using a product.' },
      { q: 'What is wireframing?', a: 'Wireframing creates a basic layout showing the structure of a page.' },
      { q: 'What is a prototype?', a: 'A prototype is an interactive model used to demonstrate and test a design.' },
      { q: 'What is typography?', a: 'Typography is the selection and arrangement of text to improve readability and visual appearance.' }
    ],
    Medium: [
      { q: 'What is user research?', a: 'User research studies user needs, behavior and problems to guide design decisions.' },
      { q: 'Explain design consistency.', a: 'Design consistency maintains common visual styles and interaction patterns across an application.' },
      { q: 'What is usability testing?', a: 'Usability testing observes users interacting with a product to identify design problems.' },
      { q: 'What is a design system?', a: 'A design system is a collection of reusable components, guidelines and design standards.' },
      { q: 'What is accessibility in design?', a: 'Accessibility ensures products can be used by people with different abilities.' }
    ],
    High: [
      { q: 'How do you improve user experience?', a: 'Understand user needs, simplify navigation, improve accessibility and test designs with users.' },
      { q: 'What is information architecture?', a: 'Information architecture organizes content so users can easily find information.' },
      { q: 'Explain responsive design.', a: 'Responsive design adapts layouts and content to different screen sizes and devices.' },
      { q: 'What is a user journey map?', a: 'A user journey map visualizes the steps and experiences users have while achieving a goal.' },
      { q: 'How do you evaluate design success?', a: 'Use usability testing, user feedback, task completion rates and engagement metrics.' }
    ]
  },
  'Cloud/DevOps Associate': {
    Basic: [
      { q: 'What is cloud computing?', a: 'Cloud computing provides computing services such as storage and servers over the internet.' },
      { q: 'What is DevOps?', a: 'DevOps combines development and operations practices to improve software delivery.' },
      { q: 'What is a server?', a: 'A server is a computer or program that provides services to other computers.' },
      { q: 'What is virtualization?', a: 'Virtualization creates virtual versions of computing resources such as servers and storage.' },
      { q: 'What is version control?', a: 'Version control tracks changes in files and helps developers collaborate.' }
    ],
    Medium: [
      { q: 'What is CI/CD?', a: 'CI/CD automates the integration, testing and delivery of software changes.' },
      { q: 'What is Docker?', a: 'Docker is a platform used to package applications and dependencies into containers.' },
      { q: 'What is cloud storage?', a: 'Cloud storage stores data on remote servers that can be accessed over the internet.' },
      { q: 'What is load balancing?', a: 'Load balancing distributes incoming traffic across multiple servers.' },
      { q: 'What is monitoring in DevOps?', a: 'Monitoring tracks system health, performance and availability.' }
    ],
    High: [
      { q: 'Explain container orchestration.', a: 'Container orchestration automates deployment, scaling and management of containers.' },
      { q: 'What is infrastructure as code?', a: 'Infrastructure as code manages infrastructure using machine-readable configuration files.' },
      { q: 'How do you secure a cloud environment?', a: 'Use identity controls, encryption, network security, monitoring and regular updates.' },
      { q: 'What is auto-scaling?', a: 'Auto-scaling automatically adjusts computing resources based on workload demand.' },
      { q: 'Explain blue-green deployment.', a: 'Blue-green deployment uses two environments to release updates with reduced downtime.' }
    ]
  }
}

const roles = Object.keys(questionBank)

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('interviewXCurrentUser'))
    } catch {
      return null
    }
  })

  const [activePage, setActivePage] = useState('Dashboard')
  const [showTextInterview, setShowTextInterview] = useState(false)
  const [showVoiceInterview, setShowVoiceInterview] = useState(false)
  const [interviewScores, setInterviewScores] = useState([])
  const [editedName, setEditedName] = useState('')

  const [practiceRole, setPracticeRole] = useState('Frontend Developer')
  const [practiceLevel, setPracticeLevel] = useState('Basic')
  const [practiceIndex, setPracticeIndex] = useState(0)
  const [practiceAnswer, setPracticeAnswer] = useState('')
  const [showAnswer, setShowAnswer] = useState(false)

  // New Question Practice AI evaluation states
  const [practiceEvaluation, setPracticeEvaluation] = useState(null)
  const [isEvaluatingPractice, setIsEvaluatingPractice] = useState(false)
  const [practiceSubmitted, setPracticeSubmitted] = useState(false)
  const [practiceError, setPracticeError] = useState('')

  useEffect(() => {
    if (currentUser) {
      const savedScores = getUserScores(currentUser.email)
      setInterviewScores(savedScores)
      localStorage.setItem(
        `interviewScores_${currentUser.email}`,
        JSON.stringify(savedScores)
      )
    }
  }, [currentUser])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        `interviewScores_${currentUser.email}`,
        JSON.stringify(interviewScores)
      )
    }
  }, [interviewScores, currentUser])

  useEffect(() => {
    if (currentUser) {
      setEditedName(currentUser.name || '')
    }
  }, [currentUser])

  function getUserScores(email) {
    try {
      return JSON.parse(localStorage.getItem(`interviewScores_${email}`) || '[]')
    } catch {
      return []
    }
  }

  const handleAuth = (user) => {
    setCurrentUser(user)
    setInterviewScores(getUserScores(user.email))
    setActivePage('Dashboard')
  }

  const handleLogout = () => {
    localStorage.removeItem('interviewXCurrentUser')
    setCurrentUser(null)
    setInterviewScores([])
    setShowTextInterview(false)
    setShowVoiceInterview(false)
    setActivePage('Dashboard')
  }

  const handleInterviewComplete = (score, type = 'Text-Based') => {
    setInterviewScores((previousScores) => [
      ...previousScores,
      {
        id: Date.now(),
        score: Number(score),
        questions: 5,
        type,
        date: new Date().toLocaleDateString()
      }
    ])
  }

  const totalInterviews = interviewScores.length

  const averageScore = totalInterviews === 0
    ? 0
    : Math.round(
        interviewScores.reduce((total, item) => total + Number(item.score || 0), 0) / totalInterviews
      )

  const questionsPracticed = interviewScores.reduce(
    (total, item) => total + Number(item.questions || 0),
    0
  )

  const performance = averageScore >= 80
    ? 'Excellent'
    : averageScore >= 60
    ? 'Good'
    : averageScore > 0
    ? 'Needs Improvement'
    : 'Not Started'

  const handleSaveSettings = () => {
    if (!editedName.trim()) {
      alert('Please enter your name.')
      return
    }

    const updatedUser = {
      ...currentUser,
      name: editedName.trim()
    }

    localStorage.setItem('interviewXCurrentUser', JSON.stringify(updatedUser))
    setCurrentUser(updatedUser)
    alert('Profile updated successfully!')
  }

  const currentQuestions = questionBank[practiceRole][practiceLevel]
  const currentQuestion = currentQuestions[practiceIndex]

  const resetPracticeState = () => {
    setPracticeAnswer('')
    setShowAnswer(false)
    setPracticeEvaluation(null)
    setPracticeSubmitted(false)
    setPracticeError('')
    setIsEvaluatingPractice(false)
  }

  const handlePracticeSubmit = async () => {
    if (!practiceAnswer.trim()) {
      setPracticeError('Please write your answer before submitting.')
      return
    }

    setIsEvaluatingPractice(true)
    setPracticeError('')
    setPracticeEvaluation(null)
    setPracticeSubmitted(false)
    setShowAnswer(false)

    try {
      const response = await fetch(
        'https://interviewx-backend-fdck.onrender.com/api/evaluate-practice',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            role: practiceRole,
            difficulty: practiceLevel,
            question: currentQuestion.q,
            answer: practiceAnswer.trim()
          })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to evaluate your answer. Please try again.')
      }

      setPracticeEvaluation(data.evaluation)
      setPracticeSubmitted(true)
    } catch (error) {
      console.error('Question Practice evaluation error:', error)
      setPracticeError(error.message || 'Unable to evaluate your answer. Please try again.')
    } finally {
      setIsEvaluatingPractice(false)
    }
  }

  const changePracticeLevel = (level) => {
    setPracticeLevel(level)
    setPracticeIndex(0)
    resetPracticeState()
  }

  const changePracticeRole = (role) => {
    setPracticeRole(role)
    setPracticeIndex(0)
    resetPracticeState()
  }

  const goToPreviousQuestion = () => {
    setPracticeIndex((previousIndex) => Math.max(previousIndex - 1, 0))
    resetPracticeState()
  }

  const goToNextQuestion = () => {
    setPracticeIndex((previousIndex) => (previousIndex + 1) % currentQuestions.length)
    resetPracticeState()
  }

  if (!currentUser) {
    return <Login onLogin={handleAuth} />
  }

  if (showTextInterview) {
    return (
      <TextInterview
        onBack={() => setShowTextInterview(false)}
        onComplete={(score) => handleInterviewComplete(score, 'Text-Based')}
      />
    )
  }

  if (showVoiceInterview) {
    return (
      <VoiceInterview
        onBack={() => setShowVoiceInterview(false)}
        onComplete={(score) => handleInterviewComplete(score, 'Voice-Based')}
      />
    )
  }

  const pageTitle = activePage

  return (
    <div className="app-container">

      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">✦</div>
          <h2>InterviewX</h2>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav>
          {['Dashboard', 'My Interviews', 'Question Practice', 'My Reports', 'Settings'].map((page) => (
            <p
              key={page}
              className={activePage === page ? 'active' : ''}
              onClick={() => setActivePage(page)}
              style={{ cursor: 'pointer' }}
            >
              {page === 'Dashboard' && '▦'}
              {page === 'My Interviews' && '▤'}
              {page === 'Question Practice' && '✎'}
              {page === 'My Reports' && '▣'}
              {page === 'Settings' && '⚙'}
              &nbsp; {page}
            </p>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">💡</div>
            <h4>Keep improving!</h4>
            <p>Every practice session brings you closer to success.</p>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ &nbsp; Logout
          </button>
        </div>
      </aside>

      <main className="main-content">

        <header className="dashboard-topbar">
          <div>
            <p className="topbar-label">YOUR PERSONAL WORKSPACE</p>
            <h2>{pageTitle}</h2>
          </div>

          <div className="user-profile">
            <div className="profile-avatar">
              {currentUser.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4>{currentUser.name}</h4>
              <p>Student</p>
            </div>
          </div>
        </header>

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome-banner">
              <div className="welcome-banner-content">
                <span className="welcome-tag">✦ YOUR INTERVIEW JOURNEY</span>
                <h1>Welcome back, {currentUser.name}! 👋</h1>
                <p>
                  Ready to build your confidence and ace your next interview?
                  Let's make today count.
                </p>
                <button
                  className="banner-button"
                  onClick={() => setShowTextInterview(true)}
                >
                  Start Practicing &nbsp; →
                </button>
              </div>

              <div className="banner-decoration">
                <div className="banner-circle"><span>✦</span></div>
                <div className="banner-small-circle">✓</div>
              </div>
            </section>

            <section className="dashboard-section">
              <div className="section-heading">
                <div>
                  <h2>Your Performance</h2>
                  <p>Track your interview preparation progress.</p>
                </div>
                <span className="live-label">● Live Statistics</span>
              </div>

              <div className="stats-container">
                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon purple-icon">▤</div>
                    <span className="stat-caption">INTERVIEWS</span>
                  </div>
                  <h1>{totalInterviews}</h1>
                  <p>Total completed interviews</p>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon blue-icon">★</div>
                    <span className="stat-caption">AVERAGE SCORE</span>
                  </div>
                  <h1>{averageScore}%</h1>
                  <p>Your overall average score</p>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon orange-icon">✎</div>
                    <span className="stat-caption">QUESTIONS</span>
                  </div>
                  <h1>{questionsPracticed}</h1>
                  <p>Total questions practiced</p>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <div className="stat-icon green-icon">↗</div>
                    <span className="stat-caption">PERFORMANCE</span>
                  </div>
                  <h1 className="performance-value">{performance}</h1>
                  <p>Your current performance level</p>
                </div>
              </div>
            </section>

            <section className="dashboard-lower">
              <div className="dashboard-panel practice-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Start Your Interview</h2>
                    <p>Choose how you want to practice today.</p>
                  </div>
                </div>

                <div className="practice-option">
                  <div className="practice-icon">📝</div>
                  <div className="practice-details">
                    <h3>Text-Based Interview</h3>
                    <p>Answer questions and receive an instant performance report.</p>
                    <button onClick={() => setShowTextInterview(true)}>
                      Start Interview →
                    </button>
                  </div>
                </div>

                <div className="practice-option voice-option">
                  <div className="practice-icon">🎤</div>
                  <div className="practice-details">
                    <h3>Voice-Based Interview</h3>
                    <p>Listen to AI questions and answer using your microphone.</p>
                    <button onClick={() => setShowVoiceInterview(true)}>
                      Start Voice Interview →
                    </button>
                  </div>
                </div>
              </div>

              <div className="dashboard-panel progress-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Performance Overview</h2>
                    <p>Your interview preparation summary.</p>
                  </div>
                </div>

                <div className="score-display">
                  <div className="score-circle">
                    <div>
                      <strong>{averageScore}%</strong>
                      <span>Average</span>
                    </div>
                  </div>
                </div>

                <div className="progress-information">
                  <div className="progress-label">
                    <span>Average interview score</span>
                    <strong>{averageScore}%</strong>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${averageScore}%` }} />
                  </div>
                  <div className="progress-note">
                    {totalInterviews === 0
                      ? 'Complete your first interview to see your progress.'
                      : `You have completed ${totalInterviews} interview${totalInterviews === 1 ? '' : 's'}. Keep practicing!`}
                  </div>
                </div>
              </div>
            </section>

            <section className="dashboard-panel recent-section">
              <div className="panel-heading">
                <div>
                  <h2>Recent Interview Activity</h2>
                  <p>Keep track of your latest practice sessions.</p>
                </div>
              </div>

              {totalInterviews === 0 ? (
                <div className="empty-activity">
                  <div>📋</div>
                  <h3>No interviews yet</h3>
                  <p>Your completed interview sessions will appear here.</p>
                  <button onClick={() => setShowTextInterview(true)}>
                    Start Your First Interview →
                  </button>
                </div>
              ) : (
                <div className="activity-list">
                  {interviewScores.slice().reverse().map((item) => (
                    <div className="activity-item" key={item.id}>
                      <div className="activity-icon">
                        {item.type === 'Voice-Based' ? '🎤' : '📝'}
                      </div>
                      <div className="activity-description">
                        <h4>{item.type || 'Text-Based'} Interview</h4>
                        <p>{item.date} · {item.questions} Questions</p>
                      </div>
                      <div className="activity-score">{item.score}%</div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activePage === 'My Interviews' && (
          <section className="dashboard-panel recent-section">
            <div className="panel-heading">
              <div>
                <h2>My Interview History</h2>
                <p>View all your completed interview sessions.</p>
              </div>
            </div>

            <div className="stats-container">
              <div className="stat-card">
                <span className="stat-caption">TOTAL INTERVIEWS</span>
                <h1>{totalInterviews}</h1>
              </div>
              <div className="stat-card">
                <span className="stat-caption">AVERAGE SCORE</span>
                <h1>{averageScore}%</h1>
              </div>
            </div>

            {interviewScores.length === 0 ? (
              <div className="empty-activity">
                <div>📋</div>
                <h3>No interviews completed yet</h3>
                <p>Your interview history will appear here after you complete an interview.</p>
                <button onClick={() => setShowTextInterview(true)}>
                  Start Your First Interview →
                </button>
              </div>
            ) : (
              <div className="activity-list">
                {interviewScores.slice().reverse().map((item) => (
                  <div className="activity-item" key={item.id}>
                    <div className="activity-icon">
                      {item.type === 'Voice-Based' ? '🎤' : '📝'}
                    </div>
                    <div className="activity-description">
                      <h4>{item.type || 'Text-Based'} Interview</h4>
                      <p>{item.date} · {item.questions} Questions</p>
                    </div>
                    <div className="activity-score">{item.score}%</div>
                  </div>
                ))}
              </div>
            )}

            <button className="banner-button" onClick={() => setShowTextInterview(true)}>
              Start New Interview →
            </button>
          </section>
        )}

        {activePage === 'Question Practice' && (
          <section className="dashboard-panel recent-section">
            <div className="panel-heading">
              <div>
                <h2>Question Practice</h2>
                <p>Improve your knowledge with role-based interview questions.</p>
              </div>
            </div>

            <div style={panelStyle}>
              <label style={labelStyle}>Select Job Role</label>
              <select
                value={practiceRole}
                onChange={(e) => changePracticeRole(e.target.value)}
                style={inputStyle}
              >
                {roles.map((role) => <option key={role}>{role}</option>)}
              </select>

              <label style={labelStyle}>Select Difficulty</label>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '22px' }}>
                {['Basic', 'Medium', 'High'].map((level) => (
                  <button
                    key={level}
                    onClick={() => changePracticeLevel(level)}
                    style={{
                      ...choiceStyle,
                      background: practiceLevel === level ? '#6c4ce4' : '#f1eff9',
                      color: practiceLevel === level ? 'white' : '#333'
                    }}
                  >
                    {level}
                  </button>
                ))}
              </div>

              <div style={questionCardStyle}>
                <p style={{ color: '#7656dc', fontWeight: '600' }}>
                  QUESTION {practiceIndex + 1} OF {currentQuestions.length}
                </p>
                <h2 style={{ lineHeight: '1.5' }}>{currentQuestion.q}</h2>

                <textarea
                  value={practiceAnswer}
                  onChange={(e) => {
                    setPracticeAnswer(e.target.value)
                    setPracticeError('')
                  }}
                  placeholder="Write your answer here..."
                  rows="5"
                  disabled={practiceSubmitted || isEvaluatingPractice}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />

                <button
                  onClick={handlePracticeSubmit}
                  disabled={isEvaluatingPractice || practiceSubmitted}
                  style={{
                    ...choiceStyle,
                    background: practiceSubmitted ? '#999' : '#6c4ce4',
                    color: 'white',
                    opacity: isEvaluatingPractice ? 0.7 : 1,
                    cursor: isEvaluatingPractice || practiceSubmitted ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isEvaluatingPractice ? 'Evaluating Answer...' : practiceSubmitted ? 'Answer Submitted ✓' : 'Submit Answer'}
                </button>

                {practiceError && (
                  <p style={{ color: '#dc3545', marginTop: '12px', fontWeight: '600' }}>
                    {practiceError}
                  </p>
                )}

                {practiceEvaluation && (
                  <div
                    style={{
                      marginTop: '20px',
                      padding: '18px',
                      borderRadius: '10px',
                      border: `1px solid ${
                        practiceEvaluation.status === 'Correct' ? '#b7e4c7' : '#f2c6c2'
                      }`,
                      background: practiceEvaluation.status === 'Correct' ? '#effaf2' : '#fff5f4',
                      lineHeight: '1.7'
                    }}
                  >
                    <h3
                      style={{
                        marginTop: 0,
                        color: practiceEvaluation.status === 'Correct' ? '#18713b' : '#b42318'
                      }}
                    >
                      {practiceEvaluation.status === 'Correct' ? '✓ Correct Answer' : '✗ Incorrect Answer'}
                    </h3>

                    <p>{practiceEvaluation.explanation}</p>

                    {Array.isArray(practiceEvaluation.missingPoints) &&
                      practiceEvaluation.missingPoints.length > 0 && (
                        <div>
                          <h4>Points to improve:</h4>
                          <ul>
                            {practiceEvaluation.missingPoints.map((point, index) => (
                              <li key={index}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                )}

                {practiceSubmitted && practiceEvaluation && (
                  <div style={{ marginTop: '18px' }}>
                    <button
                      onClick={() => setShowAnswer(!showAnswer)}
                      style={{
                        ...choiceStyle,
                        background: '#f1eff9',
                        color: '#49358f'
                      }}
                    >
                      {showAnswer ? 'Hide Sample Answer' : 'View Sample Answer'}
                    </button>

                    {showAnswer && (
                      <div style={answerStyle}>
                        <h4>Sample Answer</h4>
                        <p>{practiceEvaluation.sampleAnswer || currentQuestion.a}</p>
                      </div>
                    )}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '22px' }}>
                  <button
                    disabled={practiceIndex === 0 || isEvaluatingPractice}
                    onClick={goToPreviousQuestion}
                    style={{
                      ...choiceStyle,
                      opacity: practiceIndex === 0 ? 0.5 : 1,
                      cursor: practiceIndex === 0 ? 'not-allowed' : 'pointer'
                    }}
                  >
                    ← Previous
                  </button>

                  <button
                    disabled={isEvaluatingPractice}
                    onClick={goToNextQuestion}
                    style={{
                      ...choiceStyle,
                      background: '#6c4ce4',
                      color: 'white',
                      opacity: isEvaluatingPractice ? 0.6 : 1
                    }}
                  >
                    {practiceIndex === currentQuestions.length - 1 ? 'Start Again ↻' : 'Next Question →'}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activePage === 'My Reports' && (
          <>
            <section className="dashboard-section">
              <div className="section-heading">
                <div>
                  <h2>My Performance Reports</h2>
                  <p>Review your interview preparation progress.</p>
                </div>
              </div>

              <div className="stats-container">
                <div className="stat-card">
                  <span className="stat-caption">COMPLETED INTERVIEWS</span>
                  <h1>{totalInterviews}</h1>
                </div>
                <div className="stat-card">
                  <span className="stat-caption">AVERAGE SCORE</span>
                  <h1>{averageScore}%</h1>
                </div>
                <div className="stat-card">
                  <span className="stat-caption">QUESTIONS PRACTICED</span>
                  <h1>{questionsPracticed}</h1>
                </div>
                <div className="stat-card">
                  <span className="stat-caption">PERFORMANCE LEVEL</span>
                  <h1 className="performance-value">{performance}</h1>
                </div>
              </div>
            </section>

            <section className="dashboard-panel recent-section">
              <div className="panel-heading">
                <div>
                  <h2>Interview Score Reports</h2>
                  <p>Your recorded interview results.</p>
                </div>
              </div>

              {interviewScores.length === 0 ? (
                <div className="empty-activity">
                  <div>📊</div>
                  <h3>No reports available</h3>
                  <p>Complete an interview to generate your performance report.</p>
                  <button onClick={() => setShowTextInterview(true)}>
                    Take an Interview →
                  </button>
                </div>
              ) : (
                <div className="activity-list">
                  {interviewScores.slice().reverse().map((item) => (
                    <div className="activity-item" key={item.id}>
                      <div className="activity-icon">📊</div>
                      <div className="activity-description">
                        <h4>{item.type || 'Text-Based'} Interview Report</h4>
                        <p>{item.date} · {item.questions} Questions</p>
                      </div>
                      <div className="activity-score">{item.score}%</div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activePage === 'Settings' && (
          <section className="dashboard-panel recent-section">
            <div className="panel-heading">
              <div>
                <h2>Account Settings</h2>
                <p>Manage your InterviewX profile.</p>
              </div>
            </div>

            <div style={panelStyle}>
              <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                <div style={{
                  width: '75px',
                  height: '75px',
                  borderRadius: '50%',
                  background: '#7656dc',
                  color: 'white',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '30px',
                  margin: 'auto'
                }}>
                  {currentUser.name?.charAt(0).toUpperCase()}
                </div>
                <h2>{currentUser.name}</h2>
                <p>InterviewX Student</p>
              </div>

              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                style={inputStyle}
              />

              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                value={currentUser.email || ''}
                disabled
                style={{ ...inputStyle, background: '#eeeeee' }}
              />

              <button
                onClick={handleSaveSettings}
                style={{ ...choiceStyle, background: '#6c4ce4', color: 'white', marginTop: '15px' }}
              >
                Save Changes
              </button>

              <div style={{ marginTop: '35px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                <h3>Account Actions</h3>
                <p>Sign out of your InterviewX account on this device.</p>
                <button
                  onClick={handleLogout}
                  style={{ ...choiceStyle, background: '#dc3545', color: 'white' }}
                >
                  ↪ Logout
                </button>
              </div>
            </div>
          </section>
        )}

        <footer className="dashboard-footer">
          © 2026 InterviewX. Prepare Smarter. Interview Better.
        </footer>

      </main>
    </div>
  )
}

const panelStyle = {
  background: 'white',
  borderRadius: '14px',
  padding: '25px',
  marginTop: '20px'
}

const labelStyle = {
  display: 'block',
  fontWeight: '600',
  marginBottom: '9px',
  marginTop: '18px'
}

const inputStyle = {
  width: '100%',
  padding: '13px',
  border: '1px solid #ddd',
  borderRadius: '8px',
  marginBottom: '20px',
  fontSize: '15px',
  boxSizing: 'border-box'
}

const choiceStyle = {
  padding: '11px 18px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: '600'
}

const questionCardStyle = {
  background: '#faf9ff',
  border: '1px solid #eee8ff',
  padding: '22px',
  borderRadius: '12px'
}

const answerStyle = {
  background: '#effaf2',
  border: '1px solid #ccebd4',
  padding: '16px',
  borderRadius: '9px',
  marginTop: '18px',
  lineHeight: '1.7'
}

export default App
