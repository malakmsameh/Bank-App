import { useContext } from "react";
import { BankContext } from "./BankContext";
import AccountCard from "./AccountCard";

function Main() {
  const bank = useContext(BankContext);

  return (
    <main className="main">
      <h2>Accounts</h2>
      <div className="cards-container">
        {bank.accounts.map(function (acc) {
          return <AccountCard key={acc.id} account={acc} />;
        })}
      </div>
    </main>
  );
}

export default Main;