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