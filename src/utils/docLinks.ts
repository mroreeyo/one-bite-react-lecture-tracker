// React 공식 문서 링크 매핑
export const DOC_LINKS: Record<string, string> = {
  // React.js 개론
  'lecture-5-1': 'https://react.dev/learn',
  'lecture-5-2': 'https://react.dev/learn/start-a-new-react-project',
  'lecture-5-3': 'https://react.dev/learn/your-first-component',

  // React.js 입문
  'lecture-6-2': 'https://react.dev/learn/your-first-component',
  'lecture-6-3': 'https://react.dev/learn/writing-markup-with-jsx',
  'lecture-6-4': 'https://react.dev/learn/passing-props-to-a-component',
  'lecture-6-5': 'https://react.dev/learn/responding-to-events',
  'lecture-6-6': 'https://react.dev/learn/state-a-components-memory',
  'lecture-6-7': 'https://react.dev/learn/state-a-components-memory',
  'lecture-6-8': 'https://react.dev/learn/responding-to-events',
  'lecture-6-9': 'https://react.dev/learn/responding-to-events',
  'lecture-6-10': 'https://react.dev/reference/react/useRef',
  'lecture-6-11': 'https://react.dev/reference/react',

  // 라이프사이클
  'lecture-8-1': 'https://react.dev/learn/lifecycle-of-reactive-effects',
  'lecture-8-2': 'https://react.dev/reference/react/useEffect',
  'lecture-8-3': 'https://react.dev/reference/react/useEffect',
  'lecture-8-4': 'https://react.dev/learn/react-developer-tools',

  // useReducer
  'lecture-10-1': 'https://react.dev/reference/react/useReducer',
  'lecture-10-2': 'https://react.dev/reference/react/useReducer',

  // 최적화
  'lecture-11-1': 'https://react.dev/learn/render-and-commit',
  'lecture-11-2': 'https://react.dev/reference/react/useMemo',
  'lecture-11-3': 'https://react.dev/reference/react/memo',
  'lecture-11-4': 'https://react.dev/reference/react/useCallback',

  // Context
  'lecture-12-1': 'https://react.dev/learn/passing-data-deeply-with-context',
  'lecture-12-2': 'https://react.dev/reference/react/useContext',
  'lecture-12-3': 'https://react.dev/learn/passing-data-deeply-with-context',

  // 프로젝트3 - 라우팅
  'lecture-13-2': 'https://reactrouter.com/en/main',
  'lecture-13-3': 'https://reactrouter.com/en/main/start/tutorial',
  'lecture-13-4': 'https://reactrouter.com/en/main/components/link',
  'lecture-13-5': 'https://reactrouter.com/en/main/route/route',
};

export function getDocLink(lectureId: string): string | undefined {
  return DOC_LINKS[lectureId];
}
