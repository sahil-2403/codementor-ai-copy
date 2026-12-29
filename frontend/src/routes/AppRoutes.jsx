import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Loader from '../components/common/Loader.jsx';
import PublicLayout from '../layouts/PublicLayout.jsx';
import SiteLayout from '../layouts/SiteLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import OnboardingGuard from './OnboardingGuard.jsx';

const LandingPage = lazy(() => import('../pages/public/LandingPage.jsx'));
const LoginPage = lazy(() => import('../pages/public/LoginPage.jsx'));
const RegisterPage = lazy(() => import('../pages/public/RegisterPage.jsx'));
const VerifyEmailPage = lazy(() => import('../pages/public/VerifyEmailPage.jsx'));
const ForgotPasswordPage = lazy(() => import('../pages/public/ForgotPasswordPage.jsx'));
const ResetPasswordPage = lazy(() => import('../pages/public/ResetPasswordPage.jsx'));
const CatalogPage = lazy(() => import('../pages/onboarding/CatalogPage.jsx'));
const LevelPage = lazy(() => import('../pages/onboarding/LevelPage.jsx'));
const AssessmentIntroPage = lazy(() => import('../pages/onboarding/AssessmentIntroPage.jsx'));
const AssessmentPage = lazy(() => import('../pages/onboarding/AssessmentPage.jsx'));
const AssessmentReportPage = lazy(() => import('../pages/onboarding/AssessmentReportPage.jsx'));
const GeneratingPage = lazy(() => import('../pages/onboarding/GeneratingPage.jsx'));
const DashboardPage = lazy(() => import('../pages/learner/DashboardPage.jsx'));
const RoadmapPage = lazy(() => import('../pages/learner/RoadmapPage.jsx'));
const LessonPage = lazy(() => import('../pages/learner/LessonPage.jsx'));
const QuizPage = lazy(() => import('../pages/learner/QuizPage.jsx'));
const QuizResultPage = lazy(() => import('../pages/learner/QuizResultPage.jsx'));
const MentorPage = lazy(() => import('../pages/learner/MentorPage.jsx'));
const ProgressPage = lazy(() => import('../pages/learner/ProgressPage.jsx'));
const ReportsPage = lazy(() => import('../pages/learner/ReportsPage.jsx'));
const PracticePage = lazy(() => import('../pages/learner/PracticePage.jsx'));
const PracticeTaskPage = lazy(() => import('../pages/learner/PracticeTaskPage.jsx'));
const InterviewPage = lazy(() => import('../pages/learner/InterviewPage.jsx'));

const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'));

export default function AppRoutes() {
  return <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<SiteLayout />}>
          <Route element={<OnboardingGuard mode="needs-onboarding" />}>
            <Route path="/onboarding/catalog" element={<CatalogPage />} />
            <Route path="/onboarding/level" element={<LevelPage />} />
            <Route path="/onboarding/assessment-intro" element={<AssessmentIntroPage />} />
            <Route path="/onboarding/assessment" element={<AssessmentPage />} />
            <Route path="/onboarding/assessment-report/:assessmentId" element={<AssessmentReportPage />} />
            <Route path="/onboarding/generating" element={<GeneratingPage />} />
          </Route>
          <Route element={<OnboardingGuard mode="needs-course" />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/lessons/:lessonId" element={<LessonPage />} />
            <Route path="/quizzes/:moduleId" element={<QuizPage />} />
            <Route path="/quizzes/result/:attemptId" element={<QuizResultPage />} />
            <Route path="/mentor" element={<MentorPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/:taskId" element={<PracticeTaskPage />} />
            <Route path="/interview" element={<InterviewPage />} />
          </Route>
        </Route>


      </Route>

      <Route
        path="*"
        element={
          <Suspense fallback={<Loader label="Loading page..." />}>
            <NotFoundPage />
          </Suspense>
        }
      />
  </Routes>;
}
