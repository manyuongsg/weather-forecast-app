import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ResponsesProvider } from "./Context/ResponsesContext";
import Introduction from "./Components/Introduction";
import MainPage from "./Components/MainPage";
import RedirectOnRefresh from "./Components/RedirectOnRefresh";
import SearchResultPage from "./Components/SearchResultPage";
import { useSkyTheme } from "./hooks/useSkyTheme";

function App() {
  const { phase, gradient, accent } = useSkyTheme();

  return (
    <div
      className="App"
      data-sky-phase={phase}
      style={{ "--sky-gradient": gradient, "--sky-accent": accent }}
    >
      <ResponsesProvider>
        <Router>
          <RedirectOnRefresh>
            <Routes>
              <Route path="/" element={<Introduction />} />
              <Route path="/MainPage" element={<MainPage />} />
              <Route path="/searchResult" element={<SearchResultPage />} />
            </Routes>
          </RedirectOnRefresh>
        </Router>
      </ResponsesProvider>
    </div>
  );
}

export default App;
