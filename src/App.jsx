import {BrowserRouter, Routes, Route} from 'react-router';
import { HomePage } from './pages/home/HomePage';
import { ActiveListPage } from './pages/active/ActiveListPage';
import { PreviousListsPage } from './pages/previous/PreviousListsPage';
import './App.css'

export function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path= "/" element={<HomePage/>}/>
    <Route path="/active" element={<ActiveListPage />} />
    <Route path="/previous" element={<PreviousListsPage/>}/>
    </Routes>
    </BrowserRouter>
  );
}


