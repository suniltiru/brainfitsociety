// Emotions Data Structure based on Plutchik's Wheel of Emotions
export interface SubEmotion {
  id: string;
  name: string;
  intensity: 'low' | 'medium' | 'high';
}

export interface PrimaryEmotion {
  id: string;
  name: string;
  color: string;
  icon: string;
  subEmotions: SubEmotion[];
}

export const EMOTIONS_DATA: PrimaryEmotion[] = [
  {
    id: 'joy',
    name: 'Joy',
    color: '#FFD700',
    icon: 'emoticon-happy',
    subEmotions: [
      { id: 'joy-ecstasy', name: 'Ecstasy', intensity: 'high' },
      { id: 'joy-bliss', name: 'Bliss', intensity: 'high' },
      { id: 'joy-elation', name: 'Elation', intensity: 'medium' },
      { id: 'joy-happiness', name: 'Happiness', intensity: 'medium' },
      { id: 'joy-contentment', name: 'Contentment', intensity: 'low' },
      { id: 'joy-satisfaction', name: 'Satisfaction', intensity: 'low' },
      { id: 'joy-cheerfulness', name: 'Cheerfulness', intensity: 'medium' },
      { id: 'joy-delight', name: 'Delight', intensity: 'medium' }
    ]
  },
  {
    id: 'sadness',
    name: 'Sadness',
    color: '#4169E1',
    icon: 'emoticon-sad',
    subEmotions: [
      { id: 'sadness-despair', name: 'Despair', intensity: 'high' },
      { id: 'sadness-grief', name: 'Grief', intensity: 'high' },
      { id: 'sadness-sorrow', name: 'Sorrow', intensity: 'medium' },
      { id: 'sadness-melancholy', name: 'Melancholy', intensity: 'medium' },
      { id: 'sadness-gloom', name: 'Gloom', intensity: 'low' },
      { id: 'sadness-disappointment', name: 'Disappointment', intensity: 'low' },
      { id: 'sadness-loneliness', name: 'Loneliness', intensity: 'medium' },
      { id: 'sadness-emptiness', name: 'Emptiness', intensity: 'medium' }
    ]
  },
  {
    id: 'anger',
    name: 'Anger',
    color: '#FF4500',
    icon: 'emoticon-angry',
    subEmotions: [
      { id: 'anger-rage', name: 'Rage', intensity: 'high' },
      { id: 'anger-fury', name: 'Fury', intensity: 'high' },
      { id: 'anger-irritation', name: 'Irritation', intensity: 'low' },
      { id: 'anger-annoyance', name: 'Annoyance', intensity: 'low' },
      { id: 'anger-frustration', name: 'Frustration', intensity: 'medium' },
      { id: 'anger-resentment', name: 'Resentment', intensity: 'medium' },
      { id: 'anger-hostility', name: 'Hostility', intensity: 'high' },
      { id: 'anger-bitterness', name: 'Bitterness', intensity: 'medium' }
    ]
  },
  {
    id: 'fear',
    name: 'Fear',
    color: '#800080',
    icon: 'emoticon-neutral',
    subEmotions: [
      { id: 'fear-terror', name: 'Terror', intensity: 'high' },
      { id: 'fear-panic', name: 'Panic', intensity: 'high' },
      { id: 'fear-anxiety', name: 'Anxiety', intensity: 'medium' },
      { id: 'fear-worry', name: 'Worry', intensity: 'medium' },
      { id: 'fear-nervousness', name: 'Nervousness', intensity: 'low' },
      { id: 'fear-unease', name: 'Unease', intensity: 'low' },
      { id: 'fear-dread', name: 'Dread', intensity: 'high' },
      { id: 'fear-apprehension', name: 'Apprehension', intensity: 'medium' }
    ]
  },
  {
    id: 'surprise',
    name: 'Surprise',
    color: '#FF69B4',
    icon: 'emoticon-excited',
    subEmotions: [
      { id: 'surprise-amazement', name: 'Amazement', intensity: 'high' },
      { id: 'surprise-astonishment', name: 'Astonishment', intensity: 'high' },
      { id: 'surprise-wonder', name: 'Wonder', intensity: 'medium' },
      { id: 'surprise-curiosity', name: 'Curiosity', intensity: 'low' },
      { id: 'surprise-bewilderment', name: 'Bewilderment', intensity: 'medium' },
      { id: 'surprise-confusion', name: 'Confusion', intensity: 'low' },
      { id: 'surprise-shock', name: 'Shock', intensity: 'high' },
      { id: 'surprise-awe', name: 'Awe', intensity: 'medium' }
    ]
  },
  {
    id: 'disgust',
    name: 'Disgust',
    color: '#8B4513',
    icon: 'emoticon-sick',
    subEmotions: [
      { id: 'disgust-revulsion', name: 'Revulsion', intensity: 'high' },
      { id: 'disgust-loathing', name: 'Loathing', intensity: 'high' },
      { id: 'disgust-distaste', name: 'Distaste', intensity: 'low' },
      { id: 'disgust-aversion', name: 'Aversion', intensity: 'medium' },
      { id: 'disgust-repugnance', name: 'Repugnance', intensity: 'high' },
      { id: 'disgust-contempt', name: 'Contempt', intensity: 'medium' },
      { id: 'disgust-scorn', name: 'Scorn', intensity: 'medium' },
      { id: 'disgust-disdain', name: 'Disdain', intensity: 'low' }
    ]
  },
  {
    id: 'anticipation',
    name: 'Anticipation',
    color: '#32CD32',
    icon: 'emoticon-cool',
    subEmotions: [
      { id: 'anticipation-excitement', name: 'Excitement', intensity: 'high' },
      { id: 'anticipation-eagerness', name: 'Eagerness', intensity: 'high' },
      { id: 'anticipation-hope', name: 'Hope', intensity: 'medium' },
      { id: 'anticipation-optimism', name: 'Optimism', intensity: 'medium' },
      { id: 'anticipation-expectation', name: 'Expectation', intensity: 'low' },
      { id: 'anticipation-interest', name: 'Interest', intensity: 'low' },
      { id: 'anticipation-enthusiasm', name: 'Enthusiasm', intensity: 'high' },
      { id: 'anticipation-alertness', name: 'Alertness', intensity: 'medium' }
    ]
  },
  {
    id: 'trust',
    name: 'Trust',
    color: '#20B2AA',
    icon: 'heart',
    subEmotions: [
      { id: 'trust-admiration', name: 'Admiration', intensity: 'high' },
      { id: 'trust-love', name: 'Love', intensity: 'high' },
      { id: 'trust-acceptance', name: 'Acceptance', intensity: 'medium' },
      { id: 'trust-approval', name: 'Approval', intensity: 'medium' },
      { id: 'trust-tolerance', name: 'Tolerance', intensity: 'low' },
      { id: 'trust-respect', name: 'Respect', intensity: 'low' },
      { id: 'trust-devotion', name: 'Devotion', intensity: 'high' },
      { id: 'trust-affection', name: 'Affection', intensity: 'medium' }
    ]
  }
];

export type SortOption = 'primary' | 'alphabetical-asc' | 'alphabetical-desc' | 'intensity' | 'selection';