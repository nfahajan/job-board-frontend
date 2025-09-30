import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface JobState {
  jobs: any[]
  currentJob: any | null
  isLoading: boolean
  error?: string
  filters: {
    search?: string
    location?: string
    type?: string
    minSalary?: number
    maxSalary?: number
    companyId?: string
    page?: number
    limit?: number
  }
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const initialState: JobState = {
  jobs: [],
  currentJob: null,
  isLoading: false,
  error: undefined,
  filters: {
    page: 1,
    limit: 10,
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
}

const jobSlice = createSlice({
  name: 'job',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setJobs: (state, action: PayloadAction<any[]>) => {
      state.jobs = action.payload
      state.isLoading = false
      state.error = undefined
    },
    setCurrentJob: (state, action: PayloadAction<any | null>) => {
      state.currentJob = action.payload
    },
    setFilters: (state, action: PayloadAction<Partial<JobState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    setPagination: (state, action: PayloadAction<JobState['pagination']>) => {
      state.pagination = action.payload
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
      state.isLoading = false
    },
    clearJobs: (state) => {
      state.jobs = []
      state.currentJob = null
      state.error = undefined
    },
    clearError: (state) => {
      state.error = undefined
    },
  },
})

export const { 
  setLoading, 
  setJobs, 
  setCurrentJob, 
  setFilters, 
  setPagination, 
  setError, 
  clearJobs,
  clearError
} = jobSlice.actions

export default jobSlice.reducer 