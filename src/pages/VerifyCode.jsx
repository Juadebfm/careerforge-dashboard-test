import { VerifyCodeView } from '../components/auth/AuthViews.jsx'
import { doNothing, keepPreviewOpen } from '../data/preview.js'

export default function VerifyCode({ changeScreen }) {
  // Class exercise: handle digits, focus, expiry, resend, and a demo code.
  return <VerifyCodeView
    email="daniel@example.com"
    digits={['8', '4', '2', '', '', '']}
    expiresIn="Expires in 09:58"
    resendIn={42}
    canSubmit={false}
    onDigitChange={doNothing}
    onSubmit={keepPreviewOpen}
    onResend={doNothing}
    onChangeEmail={() => changeScreen('Sign Up')}
  />
}
