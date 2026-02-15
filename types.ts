
export enum Tone {
  FORMAL = 'Ametlik',
  INFORMAL = 'Vaba/Mitteametlik',
  FRIENDLY = 'Sõbralik',
  AUTHORITATIVE = 'Autoriteetne',
  EMPATHETIC = 'Empaatiline',
  EXCITED = 'Navi/Elevil'
}

export interface Persona {
  id: string;
  name: string;
  role: string;
  icon: string;
  defaultTone: Tone;
  demographics: string;
  interests: string;
  needs: string;
  communicationStyle: string;
  description: string;
}

export interface TransformationResult {
  original: string;
  adapted: string;
  persona: Persona;
  tone: Tone;
  timestamp: number;
}
