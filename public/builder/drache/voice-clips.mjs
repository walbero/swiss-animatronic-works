export const DRAGON_GREETING = 'Na du! Schön, dass du da bist. Wollen wir uns ein bisschen kennenlernen?';
export const DRAGON_JOKE = 'Kennst du eigentlich den neuesten Witz vom Drachen und der Hochspannungsleitung? Bei dreihundertachtzigtausend Volt ist es ein bisschen wie an Weihnachten: Man bekommt glänzende Augen … und kommt nicht mehr davon los.';
export const VOICE_NAME = 'Fino – verspielte Cartoon-Drachenstimme';
export const VOICE_VERSION = 'fino-cartoon-v11';
export const VOICE_CLIPS = [
  ['greeting', DRAGON_GREETING],
  ['resume', 'Da bin ich wieder! Schön, dass du mir zuhörst.'],
  ['turn', 'Du kannst mich auch von allen Seiten anschauen.'],
  ['hands-invitation', 'Wie wäre es, wenn wir zusammen meine Hände entdecken?'],
  ['touch-invitation', 'Du kannst mich auch streicheln. Aber bitte nicht zu fest zwicken.'],
  ...STROKE_REPLIES.map(({key,text})=>[key,text]),
  ['pinch', 'Huch! Bitte ein bisschen sanfter.'],
  ['hands', 'Oh! Meine Hände …'],
  ['thanks', 'Danke! Jetzt kann ich dich begrüssen.'],
  ['legs', 'Ich kann hüpfen! Juhuu!'],
  ['platform', 'Juhu! Jetzt kann ich die Welt entdecken!'],
  ['joke', DRAGON_JOKE],
].map(([key,text]) => ({ key, text, url: new URL('./assets/voice/'+key+'.mp3?v='+VOICE_VERSION,import.meta.url).href }));
import { STROKE_REPLIES } from './stroke-replies.mjs';
