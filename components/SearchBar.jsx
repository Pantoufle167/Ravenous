import './SearchBar.css'

function SearchBar() {
	function handleSubmit(e) {
		e.preventDefault();
		fetch('https://api.yelp.com/v3/businesses/search?sort_by=best_match&limit=20', {location: e.location, term: e.terms})
  		.then(list => list.json())
  		.then(console.log(list))
  		.catch(err => console.error(err));
	};

	return (
		<form onSubmit={handleSubmit}>
			<input id="terms" name="termes" placeholder="What do you want?" />
			<input id="location" name="location" placeholder="Location" />
			<input type="submit" className="button" value="Let's Go"/>
		</form>
	)
};

export default SearchBar;

const options = {method: 'GET', headers: {accept: 'application/json'}};

