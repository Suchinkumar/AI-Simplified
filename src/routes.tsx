import { redirect, RouteObject } from 'react-router';
import 'react';
import HomePage from './pages/index';
import VideosPage from './pages/videos';
import AboutPage from './pages/about';
import LoginPage from './pages/login';
import ExplorePage from './pages/explore';
import ResourcesPage from './pages/resources';
import CoursesPage from './pages/courses';
import ContactPage from './pages/contact';
import ClaudeVideoStudioPage from './pages/claude-video-studio';
import AiSePaisePage from './pages/ai-se-paise';
import AiSePaiseShovelPage from './pages/ai-se-paise-shovel';
import AiSePaiseDukaanPage from './pages/ai-se-paise-dukaan';
import BuildWithAiGoLivePage from './pages/build-with-ai-go-live';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = /* Airo standalone 404 */ ProdNotFoundPage;

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/videos',
    element: <VideosPage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/explore',
    element: <ExplorePage />,
  },
  {
    path: '/resources',
    element: <ResourcesPage />,
  },
  {
    path: '/resources/claude-video-studio',
    element: <ClaudeVideoStudioPage />,
  },
  {
    path: '/ai-se-paise',
    element: <AiSePaisePage />,
  },
  {
    // Short link for replying to "money" comments on reels.
    path: '/money',
    loader: () => redirect('/ai-se-paise', 301),
  },
  {
    path: '/ai-se-paise/shovel',
    element: <AiSePaiseShovelPage />,
  },
  {
    // Short link for replying to "SHOVEL" comments on reels.
    path: '/shovel',
    loader: () => redirect('/ai-se-paise/shovel', 301),
  },
  {
    path: '/ai-se-paise/dukaan',
    element: <AiSePaiseDukaanPage />,
  },
  {
    // Short link for replying to "DUKAAN" comments on reels.
    path: '/dukaan',
    loader: () => redirect('/ai-se-paise/dukaan', 301),
  },
  {
    path: '/build-with-ai/go-live',
    element: <BuildWithAiGoLivePage />,
  },
  {
    // Short link for replying to "build" comments on reels.
    path: '/build',
    loader: () => redirect('/build-with-ai/go-live', 301),
  },
  {
    // Short link for replying to "website" comments on Reel 1; lands on the build steps.
    path: '/website',
    loader: () => redirect('/build-with-ai/go-live#build', 301),
  },
  {
    path: '/courses',
    element: <CoursesPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    id: 'airo-not-found',
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/videos' | '/about' | '/login' | '/explore' | '/resources' | '/resources/claude-video-studio' | '/ai-se-paise' | '/ai-se-paise/shovel' | '/ai-se-paise/dukaan' | '/build-with-ai/go-live' | '/courses' | '/contact';

export type Params = Record<string, string | undefined>;
