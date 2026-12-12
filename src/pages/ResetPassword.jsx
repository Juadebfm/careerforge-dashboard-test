import { ResetPasswordView } from '../components/auth/AuthViews.jsx'
import { doNothing, keepPreviewOpen } from '../data/preview.js'

export default function ResetPassword({ changeScreen }) {
  // Class exercise: validate the two password fields after recovery verification.
  return <ResetPasswordView
    values={{ password: '', confirmPassword: '' }}
    onFieldChange={doNothing}
    onTogglePassword={doNothing}
    onToggleConfirmPassword={doNothing}
    onSubmit={keepPreviewOpen}
    onLogin={() => changeScreen('Sign In')}
  />
}
