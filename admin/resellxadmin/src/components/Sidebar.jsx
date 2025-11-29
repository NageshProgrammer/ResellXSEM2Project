import { Link } from 'react-router-dom';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <h2 className={styles.title}>ReSellX Admin</h2>
      <nav className={styles.nav}>
        <Link to="/">Users</Link>
        <Link to="/verifiedtickets">Verified Tickets</Link>
        <Link to="/purchasedtickets">Purchased Tickets</Link>
        <Link to="/underverification">Under Verification</Link>
        <Link to="/queries">Queries</Link>
        <Link to="/paymentdetails">Payment Details</Link>
      </nav>
    </div>
  );
};

export default Sidebar;
