import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import RootLayout from "./layout/RootLayout";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Work from "./pages/Work/Work";
import WorkDetailPage from "./pages/Work/WorkDetailPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<RootLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/work" element={<Work />} />
                    <Route path="/work/:id" element={<WorkDetailPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
