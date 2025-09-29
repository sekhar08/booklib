
import OrderDetails from "@/app/ui/cart/OrderDetails";
import Payment from "@/app/ui/cart/Payments";


const CartPage = () => {
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Cart Page</h1>
            <p>Your cart items will be displayed here.</p>

            <div>
                <OrderDetails />
                <Payment />
            </div>
        </div>
    );
}


export default CartPage;