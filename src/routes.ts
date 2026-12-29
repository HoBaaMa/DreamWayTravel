import { createBrowserRouter } from 'react-router'
import RootLayout from './components/RootLayout'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PageLoading from './components/PageLoading'

// Trip and destination pages load on demand so the landing page bundle stays small.
// The same page tree is mounted for Arabic (root, RTL) and English (`/en`, LTR).
const pages = () => [
  { index: true, Component: HomePage },
  { path: 'map-explorer', lazy: async () => ({ Component: (await import('./pages/MapExplorer')).default }) },
  { path: 'trips', lazy: async () => ({ Component: (await import('./pages/TripsPage')).default }) },
  { path: 'trips/:slug', lazy: async () => ({ Component: (await import('./pages/TripDetailPage')).default }) },
  { path: 'destinations', lazy: async () => ({ Component: (await import('./pages/DestinationsPage')).default }) },
  { path: 'destinations/:slug', lazy: async () => ({ Component: (await import('./pages/DestinationDetailPage')).default }) },
  { path: 'about', lazy: async () => ({ Component: (await import('./pages/AboutPage')).default }) },
  { path: 'contact', lazy: async () => ({ Component: (await import('./pages/ContactPage')).default }) },
  { path: '*', Component: NotFoundPage },
]

export const router = createBrowserRouter(
  [
    { path: '/en', Component: RootLayout, HydrateFallback: PageLoading, children: pages() },
    { path: '/', Component: RootLayout, HydrateFallback: PageLoading, children: pages() },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)
