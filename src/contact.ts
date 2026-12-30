import {supabase} from './authClient'

export const contactConfigured=Boolean(supabase)
export const contactTopics=['A role or a project','A question about a lesson','Working together','Something else'] as const
export type ContactMessage={name:string;email:string;topic:string;message:string;/** Decoy field: hidden from people, filled in by bots. */website:string}
export type ContactResult='sent'|'invalid'|'busy'|'failed'

/** Resolves to 'sent' only after the message is stored. The server checks every field again. */
export async function sendContactMessage(m:ContactMessage):Promise<ContactResult>{
  if(!supabase)return 'failed'
  try{
    const {data,error}=await supabase.rpc('send_contact_message',{p_name:m.name,p_email:m.email,p_topic:m.topic,p_message:m.message,p_website:m.website})
    if(error)return 'failed'
    return data==='sent'||data==='invalid'||data==='busy'?data:'failed'
  }catch{return 'failed'}
}
