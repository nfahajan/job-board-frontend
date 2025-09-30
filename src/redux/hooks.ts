import { useDispatch, useSelector } from 'react-redux'
import type { TypedUseSelectorHook } from 'react-redux'
import type { RootState, AppDispatch } from './store'

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

// Common selectors
export const useAuth = () => useAppSelector((state) => state.auth)
export const useJob = () => useAppSelector((state) => state.job)
export const useCompany = () => useAppSelector((state) => state.company)
export const useApplication = () => useAppSelector((state) => state.application)
export const useUI = () => useAppSelector((state) => state.ui)

// Common loading states
export const useIsLoading = () => useAppSelector((state) => state.ui.loading.global)
export const useIsAuthenticated = () => useAppSelector((state) => state.auth.isAuthenticated)
export const useCurrentUser = () => useAppSelector((state) => state.auth.user)

// Theme is always light, so no theme hook needed
// export const useTheme = () => useAppSelector((state) => state.ui.theme) 