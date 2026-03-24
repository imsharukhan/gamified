import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppContextProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DailyProblem from './pages/DailyProblem';
import Leaderboard from './pages/Leaderboard';
import BuildZone from './pages/BuildZone';

function App() {
  return (
    <AppContextProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="problem" element={<DailyProblem />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="build" element={<BuildZone />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppContextProvider>
  );
}

export default App;
