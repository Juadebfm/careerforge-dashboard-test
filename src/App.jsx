import { useState } from 'react'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import VerifyCode from './pages/VerifyCode.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import Dashboard from './pages/Dashboard.jsx'

const screens = {
  'Sign In': SignIn,
  'Sign Up': SignUp,
  'Forgot Password': ForgotPassword,
  'Verify Code': VerifyCode,
  'Reset Password': ResetPassword,
  Dashboard,
}

export default function App() {
  const [screen, setScreen] = useState('Sign In')
  const Screen = screens[screen]

  return <>
    <div className="starter-preview">
      <label htmlFor="preview-screen">UI preview</label>
      <select id="preview-screen" value={screen} onChange={(event) => setScreen(event.target.value)}>
        {Object.keys(screens).map((label) => <option key={label}>{label}</option>)}
      </select>
    </div>
    <Screen changeScreen={setScreen} />
  </>
}
