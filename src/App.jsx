import {BrowserRouter, Routes, Route} from 'react-router';
import { HomePage } from './pages/home/HomePage';
import { ActiveListPage } from './pages/active/ActiveListPage';
import { PreviousListsPage } from './pages/previous/PreviousListsPage';
import { Header } from './components/Header';
import { AboutPage } from './pages/about/AboutPage';
import{Footer} from './components/Footer';
import './App.css'


export function App() {
  return (
    <BrowserRouter>
     <Header/>
     <div className="page-content">
    <Routes>
    <Route path= "/" element={<HomePage/>}/>
    <Route path="/active" element={<ActiveListPage />} />
    <Route path="/previous" element={<PreviousListsPage/>}/>
    <Route path="/about" element ={<AboutPage/>} />
    </Routes>
    </div>
    <Footer/>
    </BrowserRouter>
  );
}


