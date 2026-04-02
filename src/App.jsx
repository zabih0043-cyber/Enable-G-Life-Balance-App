import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

const Module1 = lazy(() => import("./pages/Module1"));
const Module2 = lazy(() => import("./pages/Module2"));
const PageNotFound = lazy(() => import("./lib/PageNotFound"));

function RouteFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-slate-200 border-t-[#68BE45] rounded-full animate-spin" />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/module-1"
          element={(
            <Suspense fallback={<RouteFallback />}>
              <Module1 />
            </Suspense>
          )}
        />
        <Route
          path="/module-2"
          element={(
            <Suspense fallback={<RouteFallback />}>
              <Module2 />
            </Suspense>
          )}
        />
        <Route
          path="*"
          element={(
            <Suspense fallback={<RouteFallback />}>
              <PageNotFound />
            </Suspense>
          )}
        />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
