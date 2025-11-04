import type { ProgressData } from '../types';

const STORAGE_KEY = 'react_lecture_tracker_progress';

export class StorageService {
  save(data: ProgressData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.error('Local storage quota exceeded. Please export your data.');
        alert('저장 공간이 부족합니다. 데이터를 내보내기 해주세요.');
      } else {
        console.error('Failed to save progress:', error);
      }
    }
  }

  load(): ProgressData | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return null;
      
      const parsed = JSON.parse(data);
      return this.validateProgressData(parsed) ? parsed : null;
    } catch (error) {
      console.error('Failed to load progress:', error);
      if (confirm('저장된 데이터를 불러오는데 실패했습니다. 초기화하시겠습니까?')) {
        this.clear();
      }
      return null;
    }
  }

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  }

  export(): string {
    const data = this.load();
    if (!data) {
      throw new Error('No data to export');
    }
    return JSON.stringify(data, null, 2);
  }

  import(jsonString: string): ProgressData {
    try {
      const data = JSON.parse(jsonString);
      if (!this.validateProgressData(data)) {
        throw new Error('Invalid data format');
      }
      return data;
    } catch (error) {
      console.error('Failed to import data:', error);
      throw new Error('데이터 형식이 올바르지 않습니다.');
    }
  }

  downloadExport(): void {
    try {
      const jsonString = this.export();
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `react-lecture-progress-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download export:', error);
      alert('데이터 내보내기에 실패했습니다.');
    }
  }

  private validateProgressData(data: any): data is ProgressData {
    return (
      data &&
      typeof data === 'object' &&
      Array.isArray(data.completedLectures) &&
      (data.startDate === null || typeof data.startDate === 'string') &&
      (data.lastStudyDate === null || typeof data.lastStudyDate === 'string') &&
      typeof data.streak === 'number' &&
      Array.isArray(data.stamps) &&
      Array.isArray(data.achievements)
    );
  }
}

export const storageService = new StorageService();
