// React Router 관련 기능을 import한다.
// - createBrowserRouter: 브라우저 기반 라우터 생성 함수
// - Navigate: 특정 경로로 리다이렉트할 때 사용하는 컴포넌트
// - RouterProvider: 라우터를 애플리케이션 전체에 적용하는 컴포넌트
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import React, { Suspense, lazy } from 'react';

// 쿠키에서 로그인 세션 정보를 가져오기 위한 함수
import { getCookie } from '../utils/api';

// 라우트 경로 상수를 모아둔 파일에서 경로 정보 import
import { ROUTE_PATH } from './routePath';

// 공통 레이아웃
import BodyLayout from '../Layout/BodyLayout';

// Error Boundary / Suspense 관련 컴포넌트
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import ErrorFallback from '../components/ErrorFallback.jsx';
import LoadingFallback from '../components/LoadingFallback.jsx';

// 페이지는 코드 스플리팅(지연 로딩)으로 전환한다.
// - 초기 로드 속도를 개선하고, 로딩 중에는 일관된 fallback UI를 제공한다.
const HomePage = lazy(() => import('../pages/HomePage.jsx'));
const LoginPageReducer = lazy(() => import('../pages/LoginPageReducer.jsx'));
const SignupPageReducer = lazy(() => import('../pages/SignupPageReducer.jsx'));
const BoardViewPage = lazy(() => import('../pages/BoardViewPage.jsx'));
const BoardWritePageReducer = lazy(() => import('../pages/BoardWritePageReducer.jsx'));
const UserModify = lazy(() => import('../pages/UserModify.jsx'));
const PasswordModify = lazy(() => import('../pages/PasswordModify.jsx'));
// 레거시 비교용 페이지
const LoginPage = lazy(() => import('../pages/LoginPage.jsx'));
const SignupPage = lazy(() => import('../pages/SignupPage.jsx'));
const BoardWritePage = lazy(() => import('../pages/BoardWritePage.jsx'));

/**
 * ProtectedRoute
 * - 인증이 필요한 페이지를 보호하는 컴포넌트
 * - 세션 쿠키(session)가 존재하지 않으면 로그인 페이지로 리다이렉트한다.
 * - 존재할 경우(children)를 그대로 렌더링한다.
 */
const ProtectedRoute = ({ children }) => {
  const isAuth = getCookie('session'); // 세션 쿠키 확인

  // 세션이 없을 경우 로그인 페이지로 이동
  if (!isAuth) {
    return <Navigate to={ROUTE_PATH.LOGIN} />;
  }

  // 세션이 존재하면 자식 컴포넌트(children)를 렌더링
  return children;
};

/**
 * 라우터 설정
 * - createBrowserRouter를 통해 라우팅 구조를 정의한다.
 * - BodyLayout은 상위 공통 레이아웃 역할을 하며,
 *   그 하위에 페이지 컴포넌트들이 children으로 렌더링된다.
 */
const router = createBrowserRouter([
  {
    element: <BodyLayout />, // 모든 페이지의 공통 레이아웃
    children: [
      {
        path: ROUTE_PATH.HOME, // 홈 경로 ('/')
        element: (
          // 에러 경계 + 서스펜스
          // - 하위 트리에서 발생하는 렌더 오류를 경계로 막고, 로딩 중에는 fallback UI를 보여준다.
          <ErrorBoundary
            fallback={({ error, resetErrorBoundary }) => (
              <ErrorFallback error={error} resetErrorBoundary={resetErrorBoundary} />
            )}
          >
            <Suspense fallback={<LoadingFallback text="홈 화면을 불러오는 중…" />}>
              {/* 인증이 필요한 페이지이므로 ProtectedRoute로 감싼다. */}
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: ROUTE_PATH.LOGIN, // 로그인 페이지 경로
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="로그인 페이지 로딩…" />}>
              <LoginPageReducer />
            </Suspense>
          </ErrorBoundary>
        ), // 인증이 필요 없는 페이지 (Reducer 버전)
      },
      {
        path: ROUTE_PATH.SIGNUP, // 회원가입 페이지 경로
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="회원가입 페이지 로딩…" />}>
              <SignupPageReducer />
            </Suspense>
          </ErrorBoundary>
        ), // 인증이 필요 없는 페이지 (Reducer 버전)
      },
      {
        path: ROUTE_PATH.BOARD_VIEW, // 보드 상세 페이지 경로 (/board/:id)
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="게시글을 불러오는 중…" />}>
              <ProtectedRoute>
                <BoardViewPage />
              </ProtectedRoute>
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: ROUTE_PATH.BOARD_WRITE, // 보드 작성 페이지 경로 (/board/write)
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="작성 화면을 불러오는 중…" />}>
              <ProtectedRoute>
                <BoardWritePageReducer />
              </ProtectedRoute>
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: ROUTE_PATH.BOARD_EDIT, // 보드 수정 페이지 경로 (/board/:id/edit)
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="수정 화면을 불러오는 중…" />}>
              <ProtectedRoute>
                <BoardWritePageReducer />
              </ProtectedRoute>
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: ROUTE_PATH.USER_INFO_EDIT, // 회원정보 수정 페이지 경로 (/user-info-edit)
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="회원정보를 불러오는 중…" />}>
              <ProtectedRoute>
                <UserModify />
              </ProtectedRoute>
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: ROUTE_PATH.USER_PASSWORD_EDIT, // 비밀번호 수정 페이지 경로 (/password-modify)
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="비밀번호 수정 화면 로딩…" />}>
              <ProtectedRoute>
                <PasswordModify />
              </ProtectedRoute>
            </Suspense>
          </ErrorBoundary>
        ),
      },
      // 레거시 비교용 경로 (옵션)
      {
        path: '/_legacy/login',
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="레거시 로그인 로딩…" />}>
              <LoginPage />
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: '/_legacy/signup',
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="레거시 회원가입 로딩…" />}>
              <SignupPage />
            </Suspense>
          </ErrorBoundary>
        ),
      },
      {
        path: '/_legacy/board/write',
        element: (
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingFallback text="레거시 작성 화면 로딩…" />}>
              <ProtectedRoute>
                <BoardWritePage />
              </ProtectedRoute>
            </Suspense>
          </ErrorBoundary>
        ),
      },
    ],
  },
]);

/**
 * AppRouter 컴포넌트
 * - RouterProvider를 통해 전체 앱에 라우터를 적용한다.
 * - router 객체를 전달하여 라우팅 설정을 실제로 반영한다.
 */
export default function AppRouter() {
  return <RouterProvider router={router} />;
}
