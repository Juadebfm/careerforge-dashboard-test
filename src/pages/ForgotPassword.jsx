import { ForgotPasswordView } from '../components/auth/AuthViews.jsx'
import { doNothing, keepPreviewOpen } from '../data/preview.js'

export default function ForgotPassword({ changeScreen }) {
  // Class exercise: keep the entered email in state and start the recovery demo on submit.
  return <ForgotPasswordView email=""
    onFieldChange={doNothing}
    onSubmit={keepPreviewOpen}
    onLogin={() => changeScreen('Sign In')}
  />
}
