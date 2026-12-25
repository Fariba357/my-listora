import {BrowserRouter, Routes, Route} from 'react-router';
import { HomePage } from './pages/home/HomePage';
import { NewListPage } from './pages/newlist/NewListPage';
import { PreviousListsPage } from './pages/previous/PreviousListsPage';
import './App.css'

export function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path= "/" element={<HomePage/>}/>
    <Route path= "/newlist" element={<NewListPage/>}/>
    <Route path="/previous" element={<PreviousListsPage/>}/>
    </Routes>
    </BrowserRouter>
  );
}


