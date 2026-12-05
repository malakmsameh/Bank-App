// // accounts == props

// function Main({ accounts })
// {
// 	return (
// 		<main className="main">
// 			<h2>Accounts</h2>
// 			<div className="cards-container">
// 				{accounts.map((account) => (
// 					<div className="card" key={account.id}>
// 						<h3>{account.customerName}</h3>
// 						<p>Account Number: {account.accountNumber}</p>
// 						<p>Account Type: {account.accountType}</p>
// 					</div>
// 				))}
// 			</div>
// 		</main>
// 	);
// }

// export default Main;

import AccountForm from "./AccountForm";

function Main({ accounts, onAdd, onDelete }) {
  return (
    <main className="main">
      <AccountForm onAdd={onAdd} />
      <div className="cards-container">
        {accounts.map(function (acc) {
          return (
            <div className="card" key={acc.id}>
              <h3>{acc.customerName}</h3>
              <p>Number: {acc.accountNumber}</p>
              <p>Type: {acc.accountType}</p>
              <button
                onClick={function () {
                  onDelete(acc.id);
                }}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default Main;