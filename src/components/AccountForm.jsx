import { useState } from "react";

function AccountForm({ onAdd }) {
  const [customerName, setCustomerName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("Savings");

  function handleSubmit(e) {
    e.preventDefault();

    const newAccount = {
      customerName: customerName,
      accountNumber: accountNumber,
      accountType: accountType,
    };

    onAdd(newAccount);

    setCustomerName("");
    setAccountNumber("");
    setAccountType("Savings");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={function (e) {
          setCustomerName(e.target.value);
        }}
        required
      />
      <input
        type="text"
        placeholder="Account Number"
        value={accountNumber}
        onChange={function (e) {
          setAccountNumber(e.target.value);
        }}
        required
      />
      <select
        value={accountType}
        onChange={function (e) {
          setAccountType(e.target.value);
        }}
      >
        <option value="Savings">Savings</option>
        <option value="Student accounts">Student accounts</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
}

export default AccountForm;