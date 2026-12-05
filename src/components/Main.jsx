// accounts == props

function Main({ accounts })
{
	return (
		<main className="main">
			<h2>Accounts</h2>
			<div className="cards-container">
				{accounts.map((account) => (
					<div className="card" key={account.id}>
						<h3>{account.customerName}</h3>
						<p>Account Number: {account.accountNumber}</p>
						<p>Account Type: {account.accountType}</p>
					</div>
				))}
			</div>
		</main>
	);
}

export default Main;