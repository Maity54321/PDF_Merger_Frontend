import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import MergePDF from './pages/MergePDF';
import ConvertImage from './pages/ConvertImage';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<MergePDF />} />
          <Route path="/convert" element={<ConvertImage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
