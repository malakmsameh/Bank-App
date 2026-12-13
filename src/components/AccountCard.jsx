import { useContext } from "react";
import { BankContext } from "./BankContext";

function AccountCard(props) {
  const bank = useContext(BankContext);

  function deleteClick() {
    bank.deleteAccount(props.account.id);
  }

  return (
    <div className="card">
      <h3>{props.account.customerName}</h3>
      <p>Number: {props.account.accountNumber}</p>
      <p>Type: {props.account.accountType}</p>
      <button onClick={deleteClick}>Delete</button>
    </div>
  );
}

export default AccountCard;