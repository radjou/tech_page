import {LottieLight} from 'lottie-react'
import {useReducedMotion} from 'motion/react'
import rings from './milestone.json'
import {Mascot} from './Mascot'
export function Celebration(){const reduced=useReducedMotion();return <div className="celebrate"><div className="celebrate-art"><Mascot emotion="celebrating" className="section-mascot"/>{!reduced&&<LottieLight src={rings} loop={false} className="celebrate-rings"/>}</div><strong>Path complete. Great work!</strong></div>}
