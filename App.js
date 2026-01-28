import { BrowserRouter, Routes, Route } from "react-router-dom";

import Splash from "./Splash";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Aptitude from "./Aptitude";
import Coding from "./Coding";
import Interview from "./Interview";
import HRRound from "./HRRound";
import SimpleHR from "./SimpleHR";
import VRHR from "./VRHR";
import WeeklyTest from "./WeeklyTest";
import Profile from "./Profile";
import Settings from "./Settings";
import NotFound from "./NotFound";
import Analysis from "./Analysis";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/aptitude" element={<Aptitude />} />
        <Route path="/coding" element={<Coding />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/hr" element={<HRRound />} />
        <Route path="/hr/simple" element={<SimpleHR />} />
        <Route path="/hr/vr" element={<VRHR />} />
        <Route path="/weekly-test" element={<WeeklyTest />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/analysis" element={<Analysis />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
