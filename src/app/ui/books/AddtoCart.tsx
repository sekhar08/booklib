'use client'

import { useContext } from "react";
import { StoreContext } from "@/app/context";
import { ShoppingCartIcon } from "@heroicons/react/24/solid";
import { toast } from 'react-toastify';

type Book = {
  id: string;
  title: string;
  [key: string]: any;
};

type StoreContextType = {
  cartData: Book[];
  setCartData: React.Dispatch<React.SetStateAction<Book[]>>;
};

const AddToCart = ({ book }: { book: Book }) => {
  const { cartData, setCartData } = useContext(StoreContext as React.Context<StoreContextType>);

  const handleCart = (e: React.MouseEvent<HTMLButtonElement>, reason: string) => {
    e.preventDefault();
    console.log(book);
    const newData = { ...book, type: reason };
    const found = cartData.find((item: Book) => item.id === book.id);
    if (!found) {
      setCartData([...cartData, newData]);
      toast.success(`Added ${book.title} to the Cart`, {
        autoClose: 1000,
        position: 'top-right',
      });
    } else {
      toast.error(`OOPS!! You have added ${book.title} already to the Cart`, {
        position: 'top-right',
      });
    }
  };
  return (
    <div className="flex flex-col items-center gap-3 mt-5 border-t-2 p-1">
      <button
        className="bg-blue-500 text-white text-sm px-3 py-1 rounded hover:bg-blue-600"
        onClick={(event) => handleCart(event, 'Buy')}
      >
        <ShoppingCartIcon className="w-5 mr-0.5 inline" /> to Buy
      </button>
      <button
        className="bg-blue-500 text-white text-sm px-3 py-1 rounded hover:bg-blue-600"
        onClick={(event) => handleCart(event, 'Rent')}
      >
        <ShoppingCartIcon className="w-5 mr-0.5 inline" /> to Rent
      </button>
    </div>
  );
};

export default AddToCart;