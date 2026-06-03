import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [errors, setErrors] = useState({
    email: '',
    password: ''
  })

  // Email validation regex (matches standard email format)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  // Password strength validation
  const validatePassword = (password) => {
    const hasMinLength = password.length >= 8
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumbers = /\d/.test(password)
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)

    return {
      isValid: hasMinLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
      hasMinLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar
    }
  }

  // Validate email format
  const validateEmail = (email) => {
    if (!email) {
      return 'Email is required'
    }
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address'
    }
    return ''
  }

  // Handle email input change
  const handleEmailChange = (e) => {
    const value = e.target.value
    setFormData(prev => ({ ...prev, email: value }))
    setErrors(prev => ({ ...prev, email: validateEmail(value) }))
  }

  // Handle password input change
  const handlePasswordChange = (e) => {
    const value = e.target.value
    setFormData(prev => ({ ...prev, password: value }))

    if (value === '') {
      setErrors(prev => ({ ...prev, password: 'Password is required' }))
    } else {
      const validation = validatePassword(value)
      if (!validation.isValid) {
        setErrors(prev => ({ ...prev, password: 'Password does not meet requirements' }))
      } else {
        setErrors(prev => ({ ...prev, password: '' }))
      }
    }
  }

  // Check if form is valid
  const isFormValid = formData.email && formData.password && !errors.email && !errors.password

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    if (isFormValid) {
      console.log('Form submitted:', formData)
      alert(`Login successful!\nEmail: ${formData.email}`)
      setFormData({ email: '', password: '' })
      setErrors({ email: '', password: '' })
    }
  }

  const passwordValidation = validatePassword(formData.password)

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Secure Login</h1>
        <p className="subtitle">Enter your credentials to access your account</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              id="email"
              type="email"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleEmailChange}
              autoComplete="email"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              id="password"
              type="password"
              className={`form-input ${errors.password && formData.password ? 'input-error' : ''}`}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handlePasswordChange}
              autoComplete="current-password"
            />
            {errors.password && formData.password && (
              <span className="error-message">{errors.password}</span>
            )}

            {/* Password Strength Indicator */}
            {formData.password && (
              <div className="password-requirements">
                <div className="requirement-title">Password must include:</div>
                <div className={`requirement ${passwordValidation.hasMinLength ? 'met' : ''}`}>
                  <span className="check-icon">✓</span> At least 8 characters
                </div>
                <div className={`requirement ${passwordValidation.hasUpperCase ? 'met' : ''}`}>
                  <span className="check-icon">✓</span> Uppercase letter (A-Z)
                </div>
                <div className={`requirement ${passwordValidation.hasLowerCase ? 'met' : ''}`}>
                  <span className="check-icon">✓</span> Lowercase letter (a-z)
                </div>
                <div className={`requirement ${passwordValidation.hasNumbers ? 'met' : ''}`}>
                  <span className="check-icon">✓</span> Number (0-9)
                </div>
                <div className={`requirement ${passwordValidation.hasSpecialChar ? 'met' : ''}`}>
                  <span className="check-icon">✓</span> Special character (!@#$%^&*)
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`submit-button ${isFormValid ? '' : 'disabled'}`}
            disabled={!isFormValid}
          >
            Sign In
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-note">Demo Credentials:</p>
          <code>user@example.com / Password@123</code>
        </div>
      </div>
    </div>
  )
}

export default App
