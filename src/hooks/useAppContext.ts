import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

export function useProgress() {
  const { state } = useAppContext();
  return state.progress;
}

export function useFilters() {
  const { state } = useAppContext();
  return state.filters;
}

export function useUI() {
  const { state } = useAppContext();
  return state.ui;
}

export function useCourse() {
  const { state } = useAppContext();
  return state.course;
}
