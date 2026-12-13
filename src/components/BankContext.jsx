// import { createContext, useState } from "react";

// export const BankContext = createContext();

// const startAccounts = [
//   { id: 1, customerName: "Israa Othman", accountNumber: "123456", accountType: "Savings" },
//   { id: 2, customerName: "Ahmad Zahran", accountNumber: "987654", accountType: "Student accounts" },
//   { id: 3, customerName: "Lina Mansour", accountNumber: "555111", accountType: "Savings" },
// ];

// export function BankProvider(props) {
//   const [accounts, setAccounts] = useState(startAccounts);

//   function addAccount(newAcc) {
//     const accountWithId = {
//       id: Date.now(),
//       customerName: newAcc.customerName,
//       accountNumber: newAcc.accountNumber,
//       accountType: newAcc.accountType,
//     };
//     const newList = accounts.concat(accountWithId);
//     setAccounts(newList);
//   }

//   function deleteAccount(id) {
//     const newList = accounts.filter(function (acc) {
//       return acc.id !== id;
//     });
//     setAccounts(newList);
//   }

//   const value = {
//     accounts: accounts,
//     addAccount: addAccount,
//     deleteAccount: deleteAccount,
//   };

//   return <BankContext.Provider value={value}>{props.children}</BankContext.Provider>;
// }

import { createContext, useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3001/accounts";

export const BankContext = createContext();

export function BankProvider(props) {
  const [accounts, setAccounts] = useState([]);

  async function getAccounts() {
    const res = await axios.get(API_URL);
    setAccounts(res.data);
  }

  useEffect(() => {
    getAccounts();
  }, []);

  async function addAccount(newAcc) {
    await axios.post(API_URL, {
      customerName: newAcc.customerName,
      accountNumber: newAcc.accountNumber,
      accountType: newAcc.accountType,
    });
    getAccounts();
  }

  async function deleteAccount(id) {
    await axios.delete(API_URL + "/" + id);
    getAccounts();
  }

  const value = {
    accounts: accounts,
    numberOfAccounts: accounts.length,
    getAccounts: getAccounts,
    addAccount: addAccount,
    deleteAccount: deleteAccount,
  };

  return <BankContext.Provider value={value}>{props.children}</BankContext.Provider>;
}