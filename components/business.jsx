import './business.css'
function Business(business) {
	return (
	<div className="grid">
		<img className="fullrow mini" src={business.img}/>
		<h2 className="fullrow left">{business.name}</h2>
		<p className="left">{business.adress}</p>
		<p className="right highlight">{business.category}</p>
		<p className="left">{business.city}</p>
		<p className="right highlight">{business.rating} stars</p>
		<p className="left">{business.state} {business.zipcode}</p>		
		<p className="right">{business.reviewCount} reviews</p>
	</div>
	);	
};

export default Business;