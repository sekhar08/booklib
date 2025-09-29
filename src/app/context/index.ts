import { createContext } from 'react';

type Book = {
	id: string;
	title: string;
	[key: string]: any;
};

type StoreContextType = {
	cartData: Book[];
	setCartData: React.Dispatch<React.SetStateAction<Book[]>>;
};

export const StoreContext = createContext<StoreContextType>({
	cartData: [],
	setCartData: () => {},
});