import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Home from './pages/home';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="app">
        <Header />
        <Home />
        <Footer />
      </div>
    </>
  );
}

export default App;
