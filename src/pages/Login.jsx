import React, { useState } from 'react'
import { Link } from 'react-router'
import '../styles/Login.css'

const Login = () => {

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  })

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })

    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.username.trim()) {
      setError('Please enter your email or username')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters')
      return
    }

    alert('Login form validation successful!')
  }

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Login to continue your shopping journey
        </p>

        <form onSubmit={handleSubmit}>

          <div className="login-form-group">
            <label>Email or Username</label>

            <input
              type="text"
              name="username"
              placeholder="Enter email or username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="login-form-group">

            <label>Password</label>

            <div className="password-container">

              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>

          </div>

          <div className="login-options">

            <label className="remember-me">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="forgot-password"
            >
              Forgot Password?
            </Link>

          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit" className="login-btn">
            LOGIN
          </button>

          <div className="login-divider"></div>

          <p className="register-link">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </form>

      </div>

    </div>
  )
}

export default Login