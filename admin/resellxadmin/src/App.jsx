import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Users from './pages/Users';
import VerifiedTickets from './pages/VerifiedTickets';
import PurchasedTickets from './pages/PurchasedTickets';
import UnderVerification from './pages/UnderVerification';
import Queries from './pages/Queries';
import PaymentDetails from './pages/PaymentDetails';
// import AdminQueries from "./components/AdminQueries";
import './App.css';

function App() {
  return (
    <Router>
      {/* <div className={styles.container}> */}
      <div className="container">
        <Sidebar />
        {/* <div className={styles.content}> */}
        <div className="container">

          <Routes>
            <Route path="/" element={<Users />} />
            {/* <Route path="/verifiest" element={<VerifiedTickets />} /> */}
            <Route path="/purchasedtickets" element={<PurchasedTickets />} />
            <Route path="/underverification" element={<UnderVerification />} />
            <Route path="/queries" element={<Queries />} />
            <Route path="/paymentdetails" element={<PaymentDetails />} />
            <Route path="/verifiedtickets" element={<VerifiedTickets />} />
            {/* <Route path="/queries" element={<AdminQueries />} /> */}

          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
