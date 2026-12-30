export type Pose='joyful'|'curious'|'puzzled'|'reader'|'scientist'|'artist'|'celebrating'|'helper'|'waving'
/** Width divided by height of each drawing. Files are public/mascots/<pose>-<height>.webp */
const shape:Record<Pose,number>={artist:716/1124,celebrating:752/1124,curious:556/1196,helper:780/1132,joyful:984/1172,puzzled:548/1196,reader:640/1124,scientist:736/1092,waving:616/1132}
const heights=[400,1200,2400,3840]
/** Attributes for an avatar picture. `tall` is how high it is shown, as a CSS length, so the browser fetches a copy with enough pixels for the screen. */
export const avatar=(pose:Pose,tall:string,phoneTall?:string)=>{
 const wide=(h:string)=>`calc(${h} * ${shape[pose].toFixed(3)})`
 return{src:`/mascots/${pose}-1200.webp`,srcSet:heights.map(h=>`/mascots/${pose}-${h}.webp ${Math.round(h*shape[pose])}w`).join(', '),sizes:(phoneTall?`(max-width:760px) ${wide(phoneTall)}, `:'')+wide(tall)}
}
