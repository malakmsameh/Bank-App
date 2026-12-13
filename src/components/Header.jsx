import { useContext } from "react";
import { Link } from "react-router-dom";
import { BankContext } from "./BankContext";

function Header() {
  const bank = useContext(BankContext);

  return (
    <header className="header">
      <h1>Bank App</h1>
      <span>Accounts: {bank.accounts.length}</span>
      <nav>
        <Link to="/">Home</Link> | <Link to="/add">Add Account</Link> | <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

export default Header;