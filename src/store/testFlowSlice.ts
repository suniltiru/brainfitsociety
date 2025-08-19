import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TestFlowState {
  emotions: string[];
  questions: { question: string; answer: string }[];
  behaviors: { behavior: string; selected: boolean; notes?: string }[];
  notes: string;
  step: number;
  inProgress: boolean;
}

const initialState: TestFlowState = {
  emotions: [],
  questions: [],
  behaviors: [],
  notes: '',
  step: 1,
  inProgress: false,
};

const testFlowSlice = createSlice({
  name: 'testFlow',
  initialState,
  reducers: {
    startTest(state) {
      state.inProgress = true;
      state.step = 1;
      state.emotions = [];
      state.questions = [];
      state.behaviors = [];
      state.notes = '';
    },
    setEmotions(state, action: PayloadAction<string[]>) {
      state.emotions = action.payload;
    },
    setQuestions(state, action: PayloadAction<{ question: string; answer: string }[]>) {
      state.questions = action.payload;
    },
    setBehaviors(state, action: PayloadAction<{ behavior: string; selected: boolean; notes?: string }[]>) {
      state.behaviors = action.payload;
    },
    setNotes(state, action: PayloadAction<string>) {
      state.notes = action.payload;
    },
    setStep(state, action: PayloadAction<number>) {
      state.step = action.payload;
    },
    completeTest(state) {
      state.inProgress = false;
      state.step = 1;
    },
    cancelTest(state) {
      state.inProgress = false;
      state.step = 1;
      state.emotions = [];
      state.questions = [];
      state.behaviors = [];
      state.notes = '';
    },
    hydrateTest(state, action: PayloadAction<TestFlowState>) {
      return { ...action.payload };
    },
  },
});

export const {
  startTest,
  setEmotions,
  setQuestions,
  setBehaviors,
  setNotes,
  setStep,
  completeTest,
  cancelTest,
  hydrateTest,
} = testFlowSlice.actions;

export default testFlowSlice.reducer;
