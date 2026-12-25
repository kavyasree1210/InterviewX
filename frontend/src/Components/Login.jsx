
import { useState } from 'react'

const quotes = [
  'Your next opportunity starts with one confident answer.',
  'Practice today. Impress tomorrow.',
  'Confidence is built one interview at a time.',
  'Prepare with purpose. Perform with confidence.',
  'Every question is a chance to show your potential.'
]

function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [quoteIndex, setQuoteIndex] = useState(0)

  const switchMode = (mode) => {
    setIsSignup(mode)
    setError('')
    setName('')
    setEmail('')
    setPassword('')
    setConfirmPassword('')
    setShowPassword(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password || (isSignup && (!name || !confirmPassword))) {
      setError('Please fill in all the fields.')
      return
    }

    const users = JSON.parse(localStorage.getItem('interviewXUsers') || '[]')

    if (isSignup) {
      if (password.length < 6) {
        setError('Password must contain at least 6 characters.')
        return
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.')
        return
      }

      if (users.some((user) => user.email === email)) {
        setError('An account with this email already exists.')
        return
      }

      const newUser = { name, email, password }

      localStorage.setItem(
        'interviewXUsers',
        JSON.stringify([...users, newUser])
      )

      localStorage.setItem('interviewXCurrentUser', JSON.stringify(newUser))
      onLogin(newUser)
    } else {
      const user = users.find(
        (item) => item.email === email && item.password === password
      )

      if (!user) {
        setError('Invalid email or password. Please sign up first.')
        return
      }

      localStorage.setItem('interviewXCurrentUser', JSON.stringify(user))
      onLogin(user)
    }
  }

  return (
    <div className="auth-page">

      <section className="auth-visual">
        <div className="visual-overlay">
          <div className="visual-brand">
            <span className="visual-brand-icon">✦</span>
            InterviewX
          </div>

          <div className="visual-content">
            <span className="visual-label">YOUR INTERVIEW JOURNEY STARTS HERE</span>

            <h2>
              Turn Your
              <br />
              <span>Potential</span> Into
              <br />
              Performance.
            </h2>

            <p>
              Practice smarter, build confidence, and get ready
              to make your next interview count.
            </p>

            <div className="visual-features">
              <span>✦ Smart Practice</span>
              <span>✦ Performance Insights</span>
              <span>✦ Career Confidence</span>
            </div>
          </div>

          <div className="visual-quote">
            <span>✦ DAILY REMINDER</span>
            <p>"Believe in your preparation. Trust your potential."</p>
          </div>
        </div>
      </section>

      <section className="auth-form-side">
        <div className="auth-card">

          <div className="auth-logo">✦</div>

          <h1>InterviewX</h1>
          <p className="auth-tagline">Prepare Smarter. Interview Better.</p>

          <div className="quote-box">
            <span>✦ A LITTLE MOTIVATION</span>
            <p key={quoteIndex}>{quotes[quoteIndex]}</p>
            <button
              type="button"
              onClick={() =>
                setQuoteIndex((previous) => (previous + 1) % quotes.length)
              }
            >
              Next quote →
            </button>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={!isSignup ? 'auth-tab active' : 'auth-tab'}
              onClick={() => switchMode(false)}
            >
              Login
            </button>

            <button
              type="button"
              className={isSignup ? 'auth-tab active' : 'auth-tab'}
              onClick={() => switchMode(true)}
            >
              Sign Up
            </button>
          </div>

          <div className="auth-form-content" key={isSignup ? 'signup' : 'login'}>
            <h2>{isSignup ? 'Create Your Account' : 'Welcome Back!'}</h2>

            <p className="auth-description">
              {isSignup
                ? 'Start your journey towards interview success.'
                : 'Log in to continue your interview preparation.'}
            </p>

            <form onSubmit={handleSubmit}>
              {isSignup && (
                <>
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </>
              )}

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <label>Password</label>
              <div className="password-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              {isSignup && (
                <>
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </>
              )}

              {error && <p className="auth-error">{error}</p>}

              <button className="auth-submit" type="submit">
                {isSignup ? 'Create Account →' : 'Login →'}
              </button>
            </form>
          </div>

          <p className="auth-switch">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
            {' '}
            <button type="button" onClick={() => switchMode(!isSignup)}>
              {isSignup ? 'Login' : 'Sign Up'}
            </button>
          </p>

          <p className="auth-footer">
            Your journey. Your confidence. Your success.
          </p>

        </div>
      </section>
    </div>
  )
}

export default Login
