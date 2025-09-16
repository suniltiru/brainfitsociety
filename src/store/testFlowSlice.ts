import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  submitTestFlow, 
  loadTestDraft, 
  saveTestDraft 
} from './thunks';

export interface TestFlowState {
  emotions: string[];
  questions: { question: string; answer: string }[];
  behaviors: { behavior: string; selected: boolean; notes?: string }[];
  notes: string;
  step: number;
  inProgress: boolean;
  // New enterprise-level test flow state
  sessionId: string;
  startedAt: string;
  lastSavedAt: string;
  submittedAt: string;
  draftSaved: boolean;
  validationErrors: string[];
  currentStepData: {
    isValid: boolean;
    completionPercentage: number;
    requiredFields: string[];
  };
  metadata: {
    totalSteps: number;
    estimatedDuration: number;
    actualDuration: number;
    pauseCount: number;
    lastPauseAt: string;
  };
}

const initialState: TestFlowState = {
  emotions: [],
  questions: [],
  behaviors: [],
  notes: '',
  step: 1,
  inProgress: false,
  sessionId: '',
  startedAt: '',
  lastSavedAt: '',
  submittedAt: '',
  draftSaved: false,
  validationErrors: [],
  currentStepData: {
    isValid: false,
    completionPercentage: 0,
    requiredFields: [],
  },
  metadata: {
    totalSteps: 4,
    estimatedDuration: 600, // 10 minutes in seconds
    actualDuration: 0,
    pauseCount: 0,
    lastPauseAt: '',
  },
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
      state.sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      state.startedAt = new Date().toISOString();
      state.lastSavedAt = '';
      state.submittedAt = '';
      state.draftSaved = false;
      state.validationErrors = [];
      state.metadata.actualDuration = 0;
      state.metadata.pauseCount = 0;
      state.metadata.lastPauseAt = '';
    },
    setEmotions(state, action: PayloadAction<string[]>) {
      state.emotions = action.payload;
      state.lastSavedAt = new Date().toISOString();
      state.draftSaved = false;
      updateStepValidation(state);
    },
    setQuestions(state, action: PayloadAction<{ question: string; answer: string }[]>) {
      state.questions = action.payload;
      state.lastSavedAt = new Date().toISOString();
      state.draftSaved = false;
      updateStepValidation(state);
    },
    setBehaviors(state, action: PayloadAction<{ behavior: string; selected: boolean; notes?: string }[]>) {
      state.behaviors = action.payload;
      state.lastSavedAt = new Date().toISOString();
      state.draftSaved = false;
      updateStepValidation(state);
    },
    setNotes(state, action: PayloadAction<string>) {
      state.notes = action.payload;
      state.lastSavedAt = new Date().toISOString();
      state.draftSaved = false;
      updateStepValidation(state);
    },
    setStep(state, action: PayloadAction<number>) {
      state.step = action.payload;
      updateStepValidation(state);
    },
    nextStep(state) {
      if (state.step < state.metadata.totalSteps && state.currentStepData.isValid) {
        state.step += 1;
        updateStepValidation(state);
      }
    },
    previousStep(state) {
      if (state.step > 1) {
        state.step -= 1;
        updateStepValidation(state);
      }
    },
    pauseTest(state) {
      state.metadata.pauseCount += 1;
      state.metadata.lastPauseAt = new Date().toISOString();
      
      // Calculate duration so far
      if (state.startedAt) {
        const startTime = new Date(state.startedAt).getTime();
        const currentTime = Date.now();
        state.metadata.actualDuration = Math.floor((currentTime - startTime) / 1000);
      }
    },
    resumeTest(state) {
      // Test is resumed - no specific action needed
      // Duration will be calculated on completion
    },
    completeTest(state) {
      state.inProgress = false;
      state.step = 1;
      state.submittedAt = new Date().toISOString();
      
      // Calculate final duration
      if (state.startedAt) {
        const startTime = new Date(state.startedAt).getTime();
        const endTime = Date.now();
        state.metadata.actualDuration = Math.floor((endTime - startTime) / 1000);
      }
    },
    cancelTest(state) {
      state.inProgress = false;
      state.step = 1;
      state.emotions = [];
      state.questions = [];
      state.behaviors = [];
      state.notes = '';
      state.sessionId = '';
      state.startedAt = '';
      state.validationErrors = [];
      
      // Calculate cancelled duration
      if (state.startedAt) {
        const startTime = new Date(state.startedAt).getTime();
        const cancelTime = Date.now();
        state.metadata.actualDuration = Math.floor((cancelTime - startTime) / 1000);
      }
    },
    hydrateTest(state, action: PayloadAction<TestFlowState>) {
      return { ...action.payload };
    },
    markDraftSaved(state) {
      state.draftSaved = true;
      state.lastSavedAt = new Date().toISOString();
    },
    addValidationError(state, action: PayloadAction<string>) {
      if (!state.validationErrors.includes(action.payload)) {
        state.validationErrors.push(action.payload);
      }
    },
    removeValidationError(state, action: PayloadAction<string>) {
      state.validationErrors = state.validationErrors.filter(error => error !== action.payload);
    },
    clearValidationErrors(state) {
      state.validationErrors = [];
    },
  },
  extraReducers: (builder) => {
    // Submit test flow
    builder
      .addCase(submitTestFlow.pending, (state) => {
        state.validationErrors = [];
      })
      .addCase(submitTestFlow.fulfilled, (state, action) => {
        // Test submitted successfully
        state.inProgress = false;
        state.step = 1;
        state.submittedAt = new Date().toISOString();
        
        // Calculate final duration
        if (state.startedAt) {
          const startTime = new Date(state.startedAt).getTime();
          const endTime = Date.now();
          state.metadata.actualDuration = Math.floor((endTime - startTime) / 1000);
        }
        
        // Keep data for reference but mark as completed
        state.sessionId = action.payload.testId;
      })
      .addCase(submitTestFlow.rejected, (state, action) => {
        // Add submission error
        if (action.payload) {
          state.validationErrors.push(action.payload);
        }
      });

    // Load test draft
    builder
      .addCase(loadTestDraft.pending, (state) => {
        // Loading handled in UI slice
      })
      .addCase(loadTestDraft.fulfilled, (state, action) => {
        if (action.payload) {
          // Restore draft data
          const draftData = action.payload;
          Object.assign(state, draftData);
          state.draftSaved = true;
        }
      })
      .addCase(loadTestDraft.rejected, (state, action) => {
        // Failed to load draft - continue with empty state
        console.warn('Failed to load draft:', action.payload);
      });

    // Save test draft
    builder
      .addCase(saveTestDraft.pending, (state) => {
        // Saving in progress
      })
      .addCase(saveTestDraft.fulfilled, (state) => {
        state.draftSaved = true;
        state.lastSavedAt = new Date().toISOString();
      })
      .addCase(saveTestDraft.rejected, (state, action) => {
        // Draft save failed
        console.warn('Failed to save draft:', action.payload);
        // Add validation error for user awareness
        if (action.payload && !state.validationErrors.includes(action.payload)) {
          state.validationErrors.push(`Draft save failed: ${action.payload}`);
        }
      });
  },
});

// Helper function to update step validation
const updateStepValidation = (state: TestFlowState) => {
  const { step, emotions, questions, behaviors, notes } = state;
  let isValid = false;
  let completionPercentage = 0;
  let requiredFields: string[] = [];

  switch (step) {
    case 1: // Emotions step
      isValid = emotions.length > 0;
      completionPercentage = emotions.length > 0 ? 100 : 0;
      requiredFields = isValid ? [] : ['At least one emotion'];
      break;
      
    case 2: // Questions step
      const answeredQuestions = questions.filter(q => q.answer.trim() !== '');
      isValid = answeredQuestions.length > 0;
      completionPercentage = questions.length > 0 ? (answeredQuestions.length / questions.length) * 100 : 0;
      requiredFields = isValid ? [] : ['At least one answered question'];
      break;
      
    case 3: // Behaviors step
      const selectedBehaviors = behaviors.filter(b => b.selected);
      isValid = selectedBehaviors.length > 0;
      completionPercentage = behaviors.length > 0 ? (selectedBehaviors.length / behaviors.length) * 100 : 0;
      requiredFields = isValid ? [] : ['At least one selected behavior'];
      break;
      
    case 4: // Notes step (optional)
      isValid = true; // Notes are optional
      completionPercentage = notes.trim() !== '' ? 100 : 0;
      requiredFields = [];
      break;
      
    default:
      isValid = false;
      completionPercentage = 0;
      requiredFields = ['Unknown step'];
  }

  state.currentStepData = {
    isValid,
    completionPercentage,
    requiredFields,
  };
};

export const {
  startTest,
  setEmotions,
  setQuestions,
  setBehaviors,
  setNotes,
  setStep,
  nextStep,
  previousStep,
  pauseTest,
  resumeTest,
  completeTest,
  cancelTest,
  hydrateTest,
  markDraftSaved,
  addValidationError,
  removeValidationError,
  clearValidationErrors,
} = testFlowSlice.actions;

export default testFlowSlice.reducer;
