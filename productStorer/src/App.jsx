import React, {useState, useEffect} from 'react'


const App = () => {

const [product, setProduct] = useState([]);
const [loading, setLoading] = useState(true);

const fetchProducts = async() => {
  try{
  const res = await fetch ('https://fakestoreapi.com/products');
  const data = await res.json();
  setProduct(data);
  } catch(error) {
    console.error(error.message);
    throw new Error("Data could not be fetched")
  } finally{
    setLoading(false);
  }
}

useEffect(() => {
fetchProducts();
},[])

  return (
    <>
    <div>
      <h1>Welcome to fakeProductStore</h1>
      { loading? (<p>Loading....</p>)
      : (product.map((items) => {
        return(
        <div key={items.id}>
          <h4>Category: {items.category}</h4>
          <h2>Title: {items.title}</h2>
          <img src={items.image} alt={items.title}/>
          <p>price: {items.price}</p>
          <h3>Description: {items.description}</h3>
          <h5>Ratings: {items.rating.rate} stars
            from {items.rating.count} reviews
          </h5>
        </div>)
      }))}
    </div>
    </>
  )
}

export default App