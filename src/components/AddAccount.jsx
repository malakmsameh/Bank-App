// import { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { BankContext } from "../BankContext";

// function AddAccount() {
//   const bank = useContext(BankContext);
//   const navigate = useNavigate();

//   const [customerName, setCustomerName] = useState("");
//   const [accountNumber, setAccountNumber] = useState("");
//   const [accountType, setAccountType] = useState("Savings");

//   function handleSubmit(e) {
//     e.preventDefault();

//     const newAccount = {
//       customerName: customerName,
//       accountNumber: accountNumber,
//       accountType: accountType,
//     };

//     bank.addAccount(newAccount);
//     navigate("/");
//   }

//   return (
//     <main className="main">
//       <h2>Add Account</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Customer Name"
//           value={customerName}
//           onChange={function (e) {
//             setCustomerName(e.target.value);
//           }}
//           required
//         />
//         <input
//           placeholder="Account Number"
//           value={accountNumber}
//           onChange={function (e) {
//             setAccountNumber(e.target.value);
//           }}
//           required
//         />
//         <select
//           value={accountType}
//           onChange={function (e) {
//             setAccountType(e.target.value);
//           }}
//         >
//           <option value="Savings">Savings</option>
//           <option value="Student accounts">Student accounts</option>
//         </select>
//         <button type="submit">Add</button>
//       </form>
//     </main>
//   );
// }

// export default AddAccount;

import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BankContext } from "./BankContext";

function AddAccount() {
  const bank = useContext(BankContext);
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("Savings");

  async function handleSubmit(e) {
    e.preventDefault();

    const newAccount = {
      customerName: customerName,
      accountNumber: accountNumber,
      accountType: accountType,
    };

    await bank.addAccount(newAccount);
    setCustomerName("");
    setAccountNumber("");
    setAccountType("Savings");
    navigate("/");
  }

  return (
    <main className="main">
      <h2>Add Account</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Customer Name"
          value={customerName}
          onChange={function (e) {
            setCustomerName(e.target.value);
          }}
          required
        />
        <input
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
    </main>
  );
}

export default AddAccount;