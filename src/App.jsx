import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Overview from './pages/Overview';
import Customer from './pages/Customer';
import Competition from './pages/Competition';
import Product from './pages/Product';
import Economics from './pages/Economics';
import Policy from './pages/Policy';
import Engineering from './pages/Engineering';
import Risks from './pages/Risks';
import Validation from './pages/Validation';
import Decision from './pages/Decision';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/overview" replace />} />
          <Route path="overview" element={<Overview />} />
          <Route path="customer" element={<Customer />} />
          <Route path="competition" element={<Competition />} />
          <Route path="product" element={<Product />} />
          <Route path="economics" element={<Economics />} />
          <Route path="policy" element={<Policy />} />
          <Route path="engineering" element={<Engineering />} />
          <Route path="risks" element={<Risks />} />
          <Route path="validation" element={<Validation />} />
          <Route path="decision" element={<Decision />} />
        </Route>
      </Routes>
    </Router>
  );
}
