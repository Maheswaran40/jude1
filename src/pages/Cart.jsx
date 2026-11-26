
import { useSelector } from "react-redux"
import {removeItem } from "../redux/cartSlice"
import { useDispatch } from "react-redux";
function Cart() {

    let cartProducts = useSelector((state) => state.cartt)
    console.log("cartProducts", cartProducts);

    let dispatch = useDispatch()

    function deleteItem(proID){
        dispatch(removeItem(proID))
    }

    return (
        <>
            <div className="row">
                {cartProducts.map((v, i) => (
                    <div className="col-lg-6" key={i}>
                        <div className="card">
                            <img src={v.image} height="200px" width="250px" alt="" />
                            <div className="card-body">
                                <span>name:{v.name}</span>
                                <span>price : {v.price}</span>
                                <button onClick={()=>deleteItem(v.id)}>delete</button>
                            </div>
                        </div>
                    </div>
                ))}

            </div>

        </>
    )
}

export default Cart