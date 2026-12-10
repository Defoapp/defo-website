import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./component/Home";
import ScrollToTop from "./component/ScrollToTop";
import { ThemeProvider } from "./context/ThemeContext";

const About = lazy(() => import("./component/About"));
const OurStory = lazy(() => import("./component/OurStory"));
const OurCreators = lazy(() => import("./component/OurCreators"));
const OurTeams = lazy(() => import("./component/OurTeams"));
const Privacy = lazy(() => import("./component/Privacy"));
const Term = lazy(() => import("./component/Term"));
const Careers = lazy(() => import("./component/Careers"));
const Faq = lazy(() => import("./component/Faq"));
const ReportContent = lazy(() => import("./component/ReportContent"));
const Topics = lazy(() => import("./component/Topics"));
const Learn = lazy(() => import("./component/Learn/Learn"));

function PageLoader() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f8fafc] dark:bg-[#06080e] transition-colors">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-emerald-500/30 border-t-[#00f298] animate-spin" />
        <span className="text-xs font-medium tracking-wider uppercase text-slate-500 dark:text-slate-400">
          Loading...
        </span>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/OurStory" element={<OurStory />} />
            <Route path="/OurCreators" element={<OurCreators />} />
            <Route path="/OurTeams" element={<OurTeams />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Term />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/reportContent" element={<ReportContent />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/Learn" element={<Learn />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
