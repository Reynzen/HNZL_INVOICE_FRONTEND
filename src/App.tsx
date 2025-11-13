import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import CompanyList from './components/CompanyList';
import CompanyForm from './components/CompanyForm';
import CompanyDetail from './components/CompanyDetail';
import InvoiceList from './components/InvoiceList';
import InvoiceForm from './components/InvoiceForm';
import InvoiceDetail from './components/InvoiceDetail';

function App() {
  console.log('App component rendering...');

  return (
    <Router>
      <div className="App" style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
        <Navigation />
        <div className="content">
          <Routes>
            {/* Company Routes */}
            <Route path="/" element={<CompanyList />} />
            <Route path="/company/create" element={<CompanyForm />} />
            <Route path="/company/edit" element={<CompanyForm />} />
            <Route path="/company/:id" element={<CompanyDetail />} />

            {/* Invoice Routes */}
            <Route path="/invoices" element={<InvoiceList />} />
            <Route path="/invoices/create" element={<InvoiceForm />} />
            <Route path="/invoices/edit/:id" element={<InvoiceForm />} />
            <Route path="/invoices/:id" element={<InvoiceDetail />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
