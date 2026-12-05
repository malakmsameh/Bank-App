// function Header()
// {
// 	return (
// 			<header className="header">
// 				<h1>Bank App</h1>
// 			</header>
// 	);
// }

// export default Header;


function Header({ numberOfAccounts }) {
  return (
    <header className="header">
      <h1>Bank App</h1>
      <span>Accounts: {numberOfAccounts}</span>
    </header>
  );
}

export default Header;