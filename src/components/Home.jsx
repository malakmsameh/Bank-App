import { useState } from "react";
import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

const initState = {
	accounts: [
		{
			id: 1,
			customerName: "Israa Othman",
			accountNumber: "123456",
			accountType: "Savings",
		},
		{
			id: 2,
			customerName: "Ahmad Zahran",
			accountNumber: "987654",
			accountType: "Student accounts",
		},
		{
			id: 3,
			customerName: "Lina Mansour",
			accountNumber: "555111",
			accountType: "Savings",
		},
	],
};

function Home() {
	const [state, setState] = useState(initState);

	return (
		<div>
			<Header />
			<Main accounts={state.accounts} />
			<Footer />
		</div>
	);
}

export default Home;