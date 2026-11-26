import { useNavigate } from "react-router-dom"
import products from "../json/data"
import { useDispatch } from "react-redux"
import { addItems } from "../redux/cartSlice"

function Home() {


  let navigate = useNavigate()


 let dispacth =useDispatch()

  function addItemtoCart(product){
    dispacth(addItems(product))
  }
  
console.log("without use effect");

  
  return (
    <div id="home">
      <button className="btn btn-primary" onClick={()=>navigate("/cart")}>show cart</button>

      <div className="container">
        <div className="row">
          {products.map((v, i) => (
            <div className="col-lg-4" key={i} >
              <div className="card">
                <img src={v.image} height="200px" width="100%" alt="" onClick={()=>navigate(`product/${v.id}`)} />
                <div className="card-body">
                  <span>name:{v.name}</span><br />
                  <span>price:{v.price}</span><br />
                  <button onClick={()=>addItemtoCart(v)}>cart</button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home