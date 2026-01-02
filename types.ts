
export type LanguageLevel = 'Banmal' | 'Polite' | 'Formal';

export type Tab = 'home' | 'hangul' | 'grammar' | 'levels' | 'chat' | 'flashcards' | 'reading' | 'writing' | 'help' | 'profile' | 'culture' | 'lessons';

export interface DailyGoal {
  text: string;
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  targetTab: Tab;
  completed: boolean;
}

export type LessonCategory = 'Writing' | 'Grammar' | 'Topic Markers' | 'Politeness';

export interface LessonStep {
  type: 'write' | 'read' | 'grammar' | 'level';
  title: string;
  prompt: string;
  target?: string;
  hint?: string;
  options?: string[];
  requiredRepetitions?: number; // For writing/reading tasks
}

export interface Lesson {
  id: string;
  title: string;
  category: LessonCategory;
  description: string;
  duration: string;
  steps: LessonStep[];
}

export interface HangulChar {
  char: string;
  name: string;
  sound: string;
  romanization: string;
  englishApprox: string;
  example: string;
  type: 'consonant' | 'vowel' | 'combined-vowel' | 'double-consonant';
  strokes: string[];
}

export interface Flashcard {
  korean: string;
  english: string;
  pronunciation: string;
}

export interface Deck {
  id: string;
  title: string;
  cards: Flashcard[];
}

export interface ReadingText {
  id: string;
  title: string;
  category: 'Diary' | 'Folk Tale' | 'Story' | 'Fact' | 'Fairytale' | 'Cultural';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  korean: string;
  english: string;
}

export interface Scenario {
  id: string;
  title: string;
  role: string;
  level: LanguageLevel;
  description: string;
  botSpeaksFirst: boolean;
  initialMessage?: string;
  userInitiated?: boolean;
}
