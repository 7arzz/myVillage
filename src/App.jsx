import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Penduduk from "./pages/Penduduk";
import Dana from "./pages/Dana";
import Berita from "./pages/Berita";
import Kontak from "./pages/Kontak";
import Administrasi from "./pages/Administrasi";

import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profil" element={<Profil />} />
            <Route path="/penduduk" element={<Penduduk />} />
            <Route path="/dana" element={<Dana />} />
            <Route path="/berita" element={<Berita />} />
            <Route path="/kontak" element={<Kontak />} />
            <Route path="/administrasi" element={<Administrasi />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}


export default App;
