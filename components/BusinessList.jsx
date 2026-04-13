import Business from "./business"
import "./BusinessList.css"

	const list = [
		{
		img: "../src/assets/MonkeyBars.JPG",
		name: "Monkey Bars",
		adress: "123 Fake St",
		city: "San Francisco",
		state: "CA",
		zipcode: "94102",
		category: "Bar",
		rating: 4.5,
		reviewCount: 90
		},
		{
		img: "../src/assets/MonkeyBars.JPG",
		name: "Monkey Bars",
		adress: "123 Fake St",
		city: "San Francisco",
		state: "CA",
		zipcode: "94102",
		category: "Bar",
		rating: 4.5,
		reviewCount: 90
		}

	];


function BusinessList() {
	const finalList = [];
	for (let i = 0; i < list.length; i++) {
		finalList.push(Business(list[i]))
	};
	return (
		<div className="flex">
				{finalList}
		</div>
	);
};

export default BusinessList;