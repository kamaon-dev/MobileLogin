import { useState } from 'react'
import './LoginPage.css'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim()) {
      setError('이메일 또는 전화번호를 입력하세요.')
      return
    }

    if (!password.trim()) {
      setError('비밀번호를 입력하세요.')
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      alert(`로그인 시도:\n이메일: ${email}\n비밀번호: ${password}`)
    }, 1500)
  }

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="icon-header">
          <svg viewBox="0 0 64 64" className="cute-icon" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="28" width="32" height="26" rx="4" fill="#1877F2"/>
            <path d="M24 28V20C24 14.477 28.477 10 34 10C39.523 10 44 14.477 44 20V28" fill="none" stroke="#1877F2" stroke-width="4" stroke-linecap="round"/>
            <circle cx="32" cy="41" r="3" fill="#fff"/>
            <rect x="30" y="44" width="4" height="5" rx="2" fill="#fff"/>
          </svg>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="text"
              className="login-input"
              placeholder="이메일 주소 또는 전화번호"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="input-group password-group">
            <input
              type={showPassword ? 'text' : 'password'}
              className="login-input"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            {password && (
              <button
                type="button"
                className="show-password-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '숨기기' : '표시'}
              </button>
            )}
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? (
              <span className="spinner"></span>
            ) : (
              '로그인'
            )}
          </button>

          <a href="#" className="forgot-link">비밀번호를 잊으셨나요?</a>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
