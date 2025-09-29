'use client';
import { useRouter } from "next/navigation";

const PaymentButton = () => {

    const router = useRouter();

    const handlePayment = () => {
        // Implement payment logic here
        router.push('/store/track-order');
    };

    return (
        <button
            type="button"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            onClick={handlePayment}
        >
            Proceed to Payment
        </button>
    );
}

export default PaymentButton;