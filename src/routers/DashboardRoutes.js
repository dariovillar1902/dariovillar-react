import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HomeComponent } from '../components/HomeComponent';
import { NavbarComponent } from '../components/NavbarComponent';
import { PortfolioComponent } from '../components/PortfolioComponent';
import { SobreMiComponent } from '../components/SobreMiComponent';
import CVComponent from '../components/CVComponent';
import { DarkModeProvider } from '../components/darkModeContext';
import { LanguageProvider } from '../components/languageContext';
import { ContactoComponent } from '../components/ContactoComponent';
import { RouteBoundary } from '../components/ErrorBoundary';

// Private tools: their code is downloaded only on their own routes.
const JobBoardComponent = lazy(() => import('../components/JobBoardComponent'));
const RelocateJobsComponent = lazy(() => import('../components/RelocateJobsComponent'));
const JobSearchComponent = lazy(() => import('../components/JobSearchComponent'));
const InterviewComponent = lazy(() => import('../components/InterviewComponent'));

export const DashboardRoutes = () => {

  return <DarkModeProvider>
    <LanguageProvider>
      <BrowserRouter>
        <NavbarComponent />
        <RouteBoundary>
        <Suspense fallback={<main id='main' className='page' aria-busy='true' />}>
        <Routes>
          <Route path="/" element={<HomeComponent />} />
          <Route path="/sobremi" element={<SobreMiComponent />} />
          <Route path="/portfolio" element={<PortfolioComponent />} />
          <Route path="/cv" element={<CVComponent />} />
          <Route path="/cv/es" element={<CVComponent forceLang='es' />} />
          <Route path="/cv/en" element={<CVComponent forceLang='en' />} />
          <Route path='/contacto' element={<ContactoComponent />} />
          <Route path='/jobs' element={<JobBoardComponent />} />
          <Route path='/jobs/relocate' element={<RelocateJobsComponent />} />
          <Route path='/jobs/search' element={<JobSearchComponent />} />
          <Route path='/interviews' element={<InterviewComponent />} />
        </Routes>
        </Suspense>
        </RouteBoundary>
      </BrowserRouter>
    </LanguageProvider>
  </DarkModeProvider>;
};
