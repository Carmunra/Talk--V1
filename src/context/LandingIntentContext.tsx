import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { LearningGoal, ProficiencyLevel } from '../domain/types';

export type LandingScenario = 'career' | 'travel' | 'conversation';
export type LandingLevelBand = 'A1-A2' | 'B1-B2' | 'C1-C2';

export interface LandingIntentState {
  scenario: LandingScenario;
  level: LandingLevelBand;
  goal: LearningGoal;
  trackLabel?: string;
  quizCompleted: boolean;
  planName?: string;
  planLessons?: number;
  teacherName?: string;
  slotLabel?: string;
}

interface LandingIntentContextValue {
  intent: LandingIntentState;
  setScenario: (scenario: LandingScenario) => void;
  setTrack: (goal: LearningGoal, trackLabel: string, scenario?: LandingScenario) => void;
  setLevel: (level: LandingLevelBand, fromQuiz?: boolean) => void;
  setPlan: (planName: string, planLessons: number) => void;
  setTeacherSlot: (teacherName: string, slotLabel?: string) => void;
  proficiencyNumber: ProficiencyLevel;
  buildWhatsappUrl: (customIntro?: string) => string;
}

const SCENARIO_TO_GOAL: Record<LandingScenario, LearningGoal> = {
  career: LearningGoal.Business,
  travel: LearningGoal.Travel,
  conversation: LearningGoal.Conversation,
};

const SCENARIO_LABEL: Record<LandingScenario, string> = {
  career: 'Trabalho & Reuniões',
  travel: 'Viagens & Exterior',
  conversation: 'Conversação Natural',
};

const LEVEL_TO_ENUM: Record<LandingLevelBand, ProficiencyLevel> = {
  'A1-A2': ProficiencyLevel.A2_Elementary,
  'B1-B2': ProficiencyLevel.B1_Intermediate,
  'C1-C2': ProficiencyLevel.C1_Advanced,
};

const DEFAULT_STATE: LandingIntentState = {
  scenario: 'career',
  level: 'B1-B2',
  goal: LearningGoal.Business,
  quizCompleted: false,
  planName: 'Constância',
  planLessons: 8,
};

const LandingIntentContext = createContext<LandingIntentContextValue | null>(null);

export function LandingIntentProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<LandingIntentState>(DEFAULT_STATE);

  const value = useMemo<LandingIntentContextValue>(() => {
    const buildWhatsappUrl = (customIntro?: string) => {
      const parts = [
        customIntro || 'Olá! Quero agendar minha aula experimental gratuita na Talkê.',
        `Objetivo: ${intent.trackLabel || SCENARIO_LABEL[intent.scenario]}.`,
        `Nível estimado: ${intent.level}.`,
      ];
      if (intent.planName && intent.planLessons) {
        parts.push(`Plano de interesse: ${intent.planName} (${intent.planLessons} aulas/mês).`);
      }
      if (intent.teacherName) {
        parts.push(
          intent.slotLabel
            ? `Professor/horário: ${intent.teacherName} (${intent.slotLabel}).`
            : `Professor de interesse: ${intent.teacherName}.`,
        );
      }
      return `https://wa.me/5511965802237?text=${encodeURIComponent(parts.join(' '))}`;
    };

    return {
      intent,
      proficiencyNumber: LEVEL_TO_ENUM[intent.level],
      setScenario: (scenario) =>
        setIntent((prev) => ({
          ...prev,
          scenario,
          goal: SCENARIO_TO_GOAL[scenario],
          trackLabel: SCENARIO_LABEL[scenario],
        })),
      setTrack: (goal, trackLabel, scenario) =>
        setIntent((prev) => ({
          ...prev,
          goal,
          trackLabel,
          scenario: scenario ?? prev.scenario,
        })),
      setLevel: (level, fromQuiz = false) =>
        setIntent((prev) => ({
          ...prev,
          level,
          quizCompleted: fromQuiz ? true : prev.quizCompleted,
        })),
      setPlan: (planName, planLessons) =>
        setIntent((prev) => ({
          ...prev,
          planName,
          planLessons,
        })),
      setTeacherSlot: (teacherName, slotLabel) =>
        setIntent((prev) => ({
          ...prev,
          teacherName,
          slotLabel,
        })),
      buildWhatsappUrl,
    };
  }, [intent]);

  return <LandingIntentContext.Provider value={value}>{children}</LandingIntentContext.Provider>;
}

export function useLandingIntentOptional() {
  return useContext(LandingIntentContext);
}
