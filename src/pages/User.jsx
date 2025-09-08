// import Navbar from "../components/Navbar";
import { getCurrentUser } from "../utils/auth";
import { addToCart, getCart } from "../utils/cart";

export default function User({ setCartCount }) {
  const user = getCurrentUser();

  const products = [
    { name: "Wings of Fire", price: 100,imgurl:"https://rukminim2.flixcart.com/image/704/844/kl2mljk0/book/m/s/e/agni-siragugal-original-imagya5nyrhzmyvd.jpeg?q=90&crop=false" },
    { name: "psychology of money book", price: 150,imgurl:"https://m.media-amazon.com/images/I/71XEsXS5RlL._UF894,1000_QL80_.jpg" },
    { name: "Neha ", price: 200,imgurl:"https://m.media-amazon.com/images/I/41KscC9ozdL._UF894,1000_QL80_.jpg" },
  ];

  const handleAdd = (product) => {
    addToCart(user.email, product);
    setCartCount(getCart(user.email).length);
  };

  return (
    <>
    {/* <Navbar/> */}
    <div className="container mt-5">
      <h2 className="text-center">Available Books</h2>
      <div className="row">
        {products.map((p, i) => (
          <div className="col-md-4 mb-3" key={i}>
            <div className="card p-3 shadow">
              <img src={p.imgurl} height={"250px"} width={"200px"} style={{objectFit:"cover"}}/>
              <h5>{p.name}</h5>
              <p>Price: ₹{p.price}</p>
              <button className="btn btn-primary" onClick={() => handleAdd(p)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
