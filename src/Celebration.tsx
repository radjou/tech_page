import {LottieLight} from 'lottie-react'
import {useReducedMotion} from 'motion/react'
import rings from './milestone.json'
export function Celebration(){const reduced=useReducedMotion();return <div className="celebrate"><div className="celebrate-art"><img src="/mascot-800.webp" alt="Celebrating learner"/>{!reduced&&<LottieLight src={rings} loop={false} className="celebrate-rings"/>}</div><strong>Path complete. Great work!</strong></div>}
