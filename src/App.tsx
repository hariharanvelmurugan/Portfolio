import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './providers/ThemeProvider';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { Logo } from './components/common/Logo';

// Case study pages are split out of the initial bundle.
const ProjectDetails = lazy(() =>
  import('./pages/ProjectDetails').then((module) => ({ default: module.ProjectDetails })),
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((module) => ({ default: module.NotFound })),
);

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-label="Loading page">
      <Logo size={44} animated className="animate-pulse" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <Routes>
            <Route element={<RootLayout />}>
              <Route index element={<Home />} />
              <Route
                path="projects/:slug"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ProjectDetails />
                  </Suspense>
                }
              />
              <Route
                path="*"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <NotFound />
                  </Suspense>
                }
              />
            </Route>
          </Routes>
        </MotionConfig>
      </ThemeProvider>
    </BrowserRouter>
  );
}
