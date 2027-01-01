import {BrowserRouter, Routes, Route} from 'react-router';
import { HomePage } from './pages/home/HomePage';
import { ActiveListPage } from './pages/active/ActiveListPage';
import { PreviousListsPage } from './pages/previous/PreviousListsPage';
import { Header } from './components/Header';
import { AboutPage } from './pages/about/AboutPage';
import{Footer} from './components/Footer';
import { useState } from "react";
import { translations } from "./translations/translations";
import './App.css'


export function App() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
});
const t = translations[language];

  return (

   <BrowserRouter>
    <div dir={language === "fa" ? "rtl" : "ltr"}>
        <Header
            language={language}
            setLanguage={setLanguage}
            t={t}
        />

        <div className="page-content">
            <Routes>
                <Route path="/" element={<HomePage t={t} />} />
                
                <Route path="/active"  element={<ActiveListPage t={t} language={language} />}/>

                <Route path="/previous" element={<PreviousListsPage t={t} />} />
                <Route path="/about" element={<AboutPage />} />
            </Routes>
        </div>

        <Footer />
    </div>
</BrowserRouter>
  );
}


