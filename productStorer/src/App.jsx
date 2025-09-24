import {useState, useEffect} from 'react';
import './App.css';

const App = () => {

const[product, setProduct] = useState([]);
const[error, setError] = useState(false);
const[load, setLoad] = useState(true);

const fetchProducts = async() => {
  try{
    const res = await fetch ('https://fakestoreapi.com/products');
    const data = await res.json();
    setProduct(data);
  }catch(error){
    setError(true);
    console.log(error.message);
    ;
  } finally {
    setLoad(false);
  }
}

useEffect(() => {
  fetchProducts();
},[]);

return(
  <>
  <div>
    <h1>Welcome to Fake Product Store</h1>
  </div>
  {load? (<h1>Loading...</h1>) :
   product.length > 0 ? (
    <div className="product-grid">{
      product.map((items)=> {
      return(
        <div key={items.id} className="product-card">
          <h1>Product Name: {items.title}</h1>
          <h5>Category: {items.category}</h5>
          <img src={items.image} alt={items.title} width={150} />
          <h2>Price: ${items.price}</h2>
          <h3>Description: {items.description}</h3>
          <h4>Ratings: {items.rating.rate} stars out of {items.rating.count} reviews
          </h4>
        </div>)
    }
    
      )
    }
    </div>
  ): error? (<h1>Error fetching data</h1>):
  (<h1>No data was fetched...</h1>)}
  </>
)
}
export default App;