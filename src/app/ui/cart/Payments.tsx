import PaymentButton from "@/app/ui/cart/PaymentButton";

const Payment = () => {
    return (
        <div className="w-full bg-white rounded px-8 pt-6 pb-8 mb-4 text-black">
            <h2 className="text-black">Payment Section</h2>

            <form action="#" method="POST" className="space-y-6">

                <label htmlFor="cardNumber">Card Number</label>
                <input type="text" id="cardNumber" name="cardNumber" className="border border-gray-300 rounded p-2 w-full" />

                <label htmlFor="cardHolderName">Card Holder Name</label>
                <input type="text" id="cardHolderName" name="cardHolderName" className="border border-gray-300 rounded p-2 w-full" />

                <label htmlFor="expiryDate">Expiry Date</label>
                <input type="date" id="expiryDate" name="expiryDate" className="border border-gray-300 rounded p-2 w-full" />

                <label htmlFor="cvv">CVV</label>
                <input type="password" id="cvv" name="cvv" className="border border-gray-300 rounded p-2 w-full" />

               <PaymentButton />
            </form>
        </div>
    );
}


export default Payment;