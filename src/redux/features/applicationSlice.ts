import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface ApplicationState {
  applications: any[]
  currentApplication: any | null
  isLoading: boolean
  error?: string
}

const initialState: ApplicationState = {
  applications: [],
  currentApplication: null,
  isLoading: false,
  error: undefined,
}

const applicationSlice = createSlice({
  name: 'application',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setApplications: (state, action: PayloadAction<any[]>) => {
      state.applications = action.payload
      state.isLoading = false
      state.error = undefined
    },
    setCurrentApplication: (state, action: PayloadAction<any | null>) => {
      state.currentApplication = action.payload
    },
    addApplication: (state, action: PayloadAction<any>) => {
      state.applications.push(action.payload)
    },
    updateApplication: (state, action: PayloadAction<any>) => {
      const index = state.applications.findIndex(app => app.id === action.payload.id)
      if (index !== -1) {
        state.applications[index] = action.payload
      }
    },
    removeApplication: (state, action: PayloadAction<string>) => {
      state.applications = state.applications.filter(app => app.id !== action.payload)
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
      state.isLoading = false
    },
    clearApplications: (state) => {
      state.applications = []
      state.currentApplication = null
      state.error = undefined
    },
    clearError: (state) => {
      state.error = undefined
    },
  },
})

export const { 
  setLoading, 
  setApplications, 
  setCurrentApplication, 
  addApplication,
  updateApplication,
  removeApplication,
  setError, 
  clearApplications,
  clearError
} = applicationSlice.actions

export default applicationSlice.reducer 