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
import { useState } from "react";

function Main({ accounts, onAdd, onDelete }) {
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
		<main className="main">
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