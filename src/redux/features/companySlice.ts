import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface CompanyState {
  companies: any[]
  currentCompany: any | null
  isLoading: boolean
  error?: string
  filters: {
    search?: string
    location?: string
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

const initialState: CompanyState = {
  companies: [],
  currentCompany: null,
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

const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },
    setCompanies: (state, action: PayloadAction<any[]>) => {
      state.companies = action.payload
      state.isLoading = false
      state.error = undefined
    },
    setCurrentCompany: (state, action: PayloadAction<any | null>) => {
      state.currentCompany = action.payload
    },
    setFilters: (state, action: PayloadAction<Partial<CompanyState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    setPagination: (state, action: PayloadAction<CompanyState['pagination']>) => {
      state.pagination = action.payload
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload
      state.isLoading = false
    },
    clearCompanies: (state) => {
      state.companies = []
      state.currentCompany = null
      state.error = undefined
    },
    clearError: (state) => {
      state.error = undefined
    },
  },
})

export const { 
  setLoading, 
  setCompanies, 
  setCurrentCompany, 
  setFilters, 
  setPagination, 
  setError, 
  clearCompanies,
  clearError
} = companySlice.actions

export default companySlice.reducer 