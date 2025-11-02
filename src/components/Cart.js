import { useDispatch, useSelector } from "react-redux"
import ItemLists from "./ItemLists"
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
    const cartItems = useSelector((store) => store.cart.items)
    const dispatch = useDispatch();
    const handleClearCart = () =>  {
        dispatch(clearCart())
    }
    return (
        <div className="text-center">
            <h1 className="font-bold text-2xl">Cart</h1>
            
            <div>
                <button className="font-bold bg-blue-700 p-3 rounded-md m-5 text-white" onClick={handleClearCart}>Clear Cart</button>
                {cartItems.length === 0 && <h1>Cart is Empty, Add Items to Cart !</h1>}
                <ItemLists items={cartItems} />
            </div>
            
        </div>
    )
}

export default Cart