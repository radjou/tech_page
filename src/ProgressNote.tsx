import {supabase} from './authClient'
import {useAuth} from './AuthGate'
import {useProgress} from './progress'
/** One line that says where finished lessons are kept. */
export function ProgressNote(){
 const {session,ready}=useAuth(),{status}=useProgress()
 if(!supabase||!ready)return <p>Progress is saved in this browser.</p>
 if(!session)return <p>Progress is saved in this browser. <a className="progress-link" href={'/welcome/?next='+encodeURIComponent(location.pathname)}>Sign in</a> to keep it on all your devices.</p>
 return <p>{status==='account'?'Progress is saved to your account.':status==='waiting'?'Progress is saved in this browser and will be added to your account later.':'Checking your account…'}</p>
}
