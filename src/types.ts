export type VocabGroupId =
  | 'verbs'
  | 'adjectives'
  | 'daily'
  | 'time_numbers'
  | 'places_transport'
  | 'grammar_words'
  | 'family'
  | 'expressions';

export interface VocabItem {
  id: string;
  lesson: number;
  order: number;
  jp: string;
  ruby: string;
  reading: string;
  vi: string;
  pos: string;
  group: VocabGroupId;
  key: boolean;
  note: string;
}

export interface GrammarExample {
  ruby: string;
  vi: string;
}

export interface GrammarItem {
  id: string;
  lesson: number;
  code: string;
  title: string;
  formula: string;
  explanation: string;
  examples: GrammarExample[];
  note: string;
}

export interface FamilyPair {
  id: string;
  relation: string;
  ownJp: string;
  ownRuby: string;
  ownReading: string;
  otherJp: string;
  otherRuby: string;
  otherReading: string;
  source: string;
  note: string;
  key: boolean;
}

export interface ParticleItem {
  id: string;
  particle: string;
  reading: string;
  lessons: number[];
  key: boolean;
  functions: string[];
  examples: GrammarExample[];
  tip: string;
}

export interface ParticleDrillQuestion {
  id: string;
  lesson: number;
  promptRuby: string;
  vi: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface FamilyDrillOption {
  ruby: string;
  text: string;
}

export interface FamilyDrillQuestion {
  id: string;
  lesson: number;
  context: string;
  promptRuby: string;
  vi: string;
  options: FamilyDrillOption[];
  answer: string;
  explanation: string;
}

export interface LessonMeta {
  id: number;
  slug: string;
  title: string;
  jpTitle: string;
  subtitle: string;
  level: string;
  vocabCount: number;
  keyVocabCount: number;
  grammarCount: number;
  enabled: boolean;
}

export interface ManifestData {
  version: string;
  rangeLabel: string;
  source: string;
  lessons: LessonMeta[];
}

export type TabId = 'home' | 'vocab' | 'grammar' | 'games' | 'progress';

export type GameId = 'flashcard' | 'quiz' | 'matching' | 'drill' | 'typing';

export interface GameRecords {
  quizBestScore: number;
  quizBestStreak: number;
  matchingBestSeconds: number | null;
  drillBestAccuracy: number;
  typingBestScore: number;
  typingBestStreak: number;
}

export interface UserProgress {
  masteredVocabIds: string[];
  reviewVocabIds: string[];
  understoodGrammarIds: string[];
  streakDays: number;
  lastStudyDate: string | null; // YYYY-MM-DD
  totalSessions: number;
  lastLessonId: number;
  records: GameRecords;
  settings: {
    showFurigana: boolean;
    darkMode: boolean;
    speechRate: number;
  };
}
