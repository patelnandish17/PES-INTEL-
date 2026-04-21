import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Shell } from './components/Layout/Shell';
import { Dashboard } from './pages/Dashboard';
import { Explore } from './pages/Explore';
import { CompanyDetail } from './pages/CompanyDetail';
import { Compare } from './pages/Compare';
import { SkillMapping } from './pages/SkillMapping';
import { Analytics } from './pages/Analytics';

export default function App() {
  return (
    <Router>
      <Shell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/categories" element={<Navigate to="/explore" replace />} />
          <Route path="/company/:id" element={<CompanyDetail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/skill-mapping" element={<SkillMapping />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Shell>
    </Router>
  );
}
