import { HashRouter, Route, Routes } from "react-router-dom";
import { defaultProfile } from "./data/profile.js";
import { useStored } from "./lib/store.js";
import Shell from "./components/Shell.jsx";
import Home from "./pages/Home.jsx";
import Subjects from "./pages/Subjects.jsx";
import SubjectDetail from "./pages/SubjectDetail.jsx";
import Labs from "./pages/Labs.jsx";
import LabDetail from "./pages/LabDetail.jsx";
import Playground from "./pages/Playground.jsx";
import Hackathons from "./pages/Hackathons.jsx";
import Projects from "./pages/Projects.jsx";
import SkillLearn from "./pages/SkillLearn.jsx";
import Careers from "./pages/Careers.jsx";
import IdCard from "./pages/IdCard.jsx";
import About from "./pages/About.jsx";
import { EmptyState } from "./components/ui.jsx";
import { Link } from "react-router-dom";

// Older saved copies can hold empty contact fields. Fill them from the file.
function withContacts(saved) {
  const merged = { ...defaultProfile, ...saved };
  for (const key of ["email", "github", "linkedin", "targetRole"]) {
    if (!merged[key]) merged[key] = defaultProfile[key];
  }
  return merged;
}

export default function App() {
  const [saved, setProfile] = useStored("stacks.profile", defaultProfile);
  const profile = withContacts(saved);

  return (
    <HashRouter>
      <Shell profile={profile}>
        <Routes>
          <Route path="/" element={<Home profile={profile} />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/subjects/:slug" element={<SubjectDetail />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/labs/:slug" element={<LabDetail />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/hackathons" element={<Hackathons profile={profile} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skilllearn" element={<SkillLearn />} />
          <Route path="/careers" element={<Careers profile={profile} />} />
          <Route path="/id-card" element={<IdCard profile={profile} />} />
          <Route path="/about" element={<About profile={profile} setProfile={setProfile} />} />
          <Route
            path="*"
            element={
              <EmptyState
                title="Page not found"
                body="That address is not part of the library."
                action={
                  <Link to="/" className="btn-primary">
                    Go home
                  </Link>
                }
              />
            }
          />
        </Routes>
      </Shell>
    </HashRouter>
  );
}
