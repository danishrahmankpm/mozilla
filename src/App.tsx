
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ArticlePage from "./components/ui/articlePage";
import Homepage from "./homepage";

export default function App() {


  return (
    <Router>
      <Routes>
        <Route path="/article/:id" element={<ArticlePage />} />
        <Route path="/" element={<Homepage />} />
      </Routes>
    </Router>

  );
}
