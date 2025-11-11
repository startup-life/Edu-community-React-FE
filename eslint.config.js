// eslint.config.js

// ESLint 공식 JavaScript 규칙 세트
import js from '@eslint/js';

// React 관련 린트 플러그인 (JSX 문법, 컴포넌트 규칙 등)
import react from 'eslint-plugin-react';

// React 훅 관련 규칙 (useEffect, useState 등)
import reactHooks from 'eslint-plugin-react-hooks';

// 접근성 관련 규칙 (aria-* 속성, 대체 텍스트 등)
import jsxA11y from 'eslint-plugin-jsx-a11y';

// import/export 관련 규칙 (모듈 경로 정렬, 중복 import 방지 등)
import importPlugin from 'eslint-plugin-import';

// 코드 포맷팅을 위한 Prettier 규칙
import prettier from 'eslint-plugin-prettier';

// 브라우저 및 ECMAScript 전역 변수 정의 (예: window, document 등)
import globals from 'globals';

// ESLint의 Flat Config 방식에서 사용하는 함수
import { defineConfig, globalIgnores } from 'eslint/config';

// defineConfig 함수를 사용해 설정을 내보낸다.
// Flat Config 방식에서는 배열 형태로 여러 설정을 병합할 수 있다.
export default defineConfig([
  // globalIgnores는 전역적으로 ESLint가 무시할 폴더나 파일을 지정한다.
  // node_modules, dist, build, coverage 폴더는 보통 검사할 필요가 없기 때문에 제외한다.
  globalIgnores(['node_modules', 'dist', 'build', 'coverage']),

  {
    // 검사할 파일 범위를 지정한다.
    // src 디렉터리 내부의 js, jsx, ts, tsx 파일을 대상으로 한다.
    files: ['src/**/*.{js,jsx,ts,tsx}'],

    // 언어 및 파서 관련 옵션을 설정한다.
    languageOptions: {
      // 최신 ECMAScript 문법을 사용하도록 지정한다.
      ecmaVersion: 'latest',
      // 모듈 시스템(import/export)을 사용하는 프로젝트임을 명시한다.
      sourceType: 'module',
      // 브라우저 환경 및 최신 ECMAScript 전역 변수를 사용할 수 있도록 지정한다.
      globals: {
        ...globals.browser,
        ...globals.es2021,
      },
      // JSX 문법을 허용한다.
      parserOptions: {
        ecmaFeatures: { jsx: true }, // JSX fragment(<></>) 허용
      },
    },

    // 사용할 플러그인을 등록한다.
    // 각 플러그인은 rules에서 참조할 수 있다.
    plugins: {
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      prettier,
    },

    // React 버전을 자동으로 감지해 적절한 규칙을 적용한다.
    settings: {
      react: { version: 'detect' },
    },

    // 실제 린트 규칙을 정의한다.
    // recommended 세트를 기반으로 확장하고, 추가로 몇 가지 커스텀 규칙을 덧붙인다.
    rules: {
      // 기본 JavaScript 권장 규칙 세트
      ...js.configs.recommended.rules,

      // React 관련 권장 규칙 세트
      ...react.configs.recommended.rules,

      // React Hooks 관련 권장 규칙 세트
      ...reactHooks.configs.recommended.rules,

      // 접근성 관련 권장 규칙 세트
      ...jsxA11y.configs.recommended.rules,

      // import/export 관련 권장 규칙 세트
      ...importPlugin.configs.recommended.rules,

      // 코드 포맷이 Prettier 규칙을 따르도록 강제한다.
      'prettier/prettier': 'error',

      // React 17 이상에서는 JSX를 사용할 때 React를 import할 필요가 없으므로 비활성화한다.
      'react/react-in-jsx-scope': 'off',

      // prop-types 관련 규칙 제거
      'react/prop-types': 'off',
    },
  },
]);
