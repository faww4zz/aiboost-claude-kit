import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AppLayout from '@/components/AppLayout'
import LandingPage from '@/pages/landing'
import StartPage from '@/pages/start'
import HomePage from '@/pages/home'
import CoachPage from '@/pages/coach'
import SkillsPage from '@/pages/skills'
import LessonPage from '@/pages/skills/Lesson'
import UseCasesPage from '@/pages/usecases'
import ProgressPage from '@/pages/progress'
import HqPage from '@/pages/hq'
import HqReportPage from '@/pages/hq/Report'
import SettingsPage from '@/pages/settings'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/start" element={<StartPage />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="coach" element={<CoachPage />} />
          <Route path="skills" element={<SkillsPage />} />
          <Route path="skills/:lessonId" element={<LessonPage />} />
          <Route path="usecases" element={<UseCasesPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="hq" element={<HqPage />} />
          <Route path="hq/report" element={<HqReportPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
