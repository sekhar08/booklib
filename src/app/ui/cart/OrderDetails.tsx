'use client'

import { StoreContext } from "@/app/context";
import { useContext } from "react";


const OrderDetails = () => {

    const { cartData } = useContext(StoreContext);

    const booksToBuy = cartData.filter(book => book.type === 'Buy');

    const totalBooksToBuy = booksToBuy.reduce((total, book) => total + (book.sellPrice || 0), 0);

    const booksToRent = cartData.filter(book => book.type === 'Rent');


    const booksToRentTotal = booksToRent.reduce((total, book) => total + (book.rentPrice || 0), 0);

    console.log('Books to Buy:', totalBooksToBuy);
    console.log('Books to Rent:', booksToRentTotal);
    const deliveryCharge =  (totalBooksToBuy + booksToRentTotal) > 500 ? 0 : 50;
    

    return (
        <div className="w-full bg-white rounded px-8 pt-6 pb-8 mb-4 text-black">
            <h2 className="text-black">Order Details</h2>
            <ul>
                {booksToBuy.length > 0 && (
                    <li className="mb-4">
                        <h3 className="text-lg font-semibold mb-2">Books to Buy:</h3>
                        <ul className="list-disc list-inside">
                            {booksToBuy.map((book) => (
                                <li key={book.id} className="mb-1 flex items-center justify-between">
                                    <span>{book.title} - ₹{book.sellPrice || 0}</span>
                                    <button className="bg-red-500 text-white rounded px-3 py-1 ml-4" onClick={() => {}}>

                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
            </svg>
                            </button>
                                </li>
                            ))}
                        </ul>
                        <p className="font-bold">Total Buy Price: ₹{totalBooksToBuy}</p>
                    </li>
                )}

                {booksToRent.length > 0 && (
                    <li className="mb-4">
                        <h3 className="text-lg font-semibold mb-2">Books to Rent:</h3>
                        <ul className="list-disc list-inside">
                            {booksToRent.map((book) => (
                                <li key={book.id} className="mb-1 flex items-center justify-between">
                                    <span>{book.title} - ₹{book.rentPrice || 0}</span>
                                    <button className="bg-red-500 text-white rounded px-3 py-1 ml-4" onClick={() => {}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
</svg>
            </button>
                                </li>
                            ))}
                        </ul>
                        <p className="font-bold">Total Rent Price: ₹{booksToRentTotal}</p>
                    </li>
                )}

                {(booksToBuy.length > 0 || booksToRent.length > 0) && (
                    <>
                        <li>
                            <p className="font-bold text-lg">Delivery Charge: ₹{deliveryCharge}</p>
                        </li>
                        <li className="mt-4">
                            <p className="font-bold text-xl">Grand Total: ₹{totalBooksToBuy + booksToRentTotal + deliveryCharge} (Buy + Rent + Delivery)</p>
                        </li>
                    </>
                )}
            </ul>
        </div>
    );
}

export default OrderDetails;