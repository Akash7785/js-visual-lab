import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import LandingPage from "./LandingPage";
import NavBar from "./NavBar";
import VariableMemorySimulator from "./VariableMemorySimulator";
import IntroductionSection from "./IntroductionSection";
import DataTypesSection from "./DataTypesSection";
import VariablesSection from "./VariablesSection";
import OperatorsSection from "./OperatorsSection";
import ConditionalStatementsSection from "./ConditionalStatementsSection";
import LoopsSection from "./LoopsSection";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      {/* <NavBar /> */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/introduction" element={<IntroductionSection />} />
        <Route path="/variables" element={<VariablesSection />} />
        <Route path="/data-types" element={<DataTypesSection />} />
        <Route path="/memory" element={<VariableMemorySimulator />} />
        <Route path="/operators" element={<OperatorsSection />} />
        <Route
          path="/conditional-statements"
          element={<ConditionalStatementsSection />}
        />
        <Route path="/loops" element={<LoopsSection />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
