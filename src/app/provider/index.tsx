'use client'

import { useState } from "react"    
import { StoreContext } from "../context"

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
    const [cartData, setCartData] = useState<any[]>([]);

    return (
        <StoreContext.Provider value={{ cartData, setCartData }}>
            {children}
        </StoreContext.Provider>
    );
}