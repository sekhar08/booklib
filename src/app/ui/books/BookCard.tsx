import Image from "next/image";
import Link from "next/link";
import AddToCart from "./AddtoCart";
import { CurrencyRupeeIcon, ArchiveBoxIcon, ArchiveBoxXMarkIcon } from "@heroicons/react/24/solid";

const BookCard = ({book}: any) => {
  return(
    <Link
      href={`/store/${book.id}`}>
      <div className="flex flex-col items-center rounded-xl bg-gray-50 p-2 m-2 shadow-sm">
        <div className="flex p-4">
          <h3 className="ml-2 text-lg font-semibold text-black text-center">{book.title}</h3>
        </div>
        <div className="mb-2 flex items-center justify-center">
          <Image
            className="rounded-md object-contain bg-white"
            src={book.cover}
            alt={book.title}
            width={180}
            height={240}
            style={{ width: '180px', height: '240px', objectFit: 'contain' }}
            priority={true}
          />
        </div>
        <div className="flex flex-col justify-around truncate rounded-xl bg-white px-4 py-6 w-full">
          <div className="flex justify-around mb-2">
            <div>
              {book.stock ? (
                <div className="flex items-center">
                  <ArchiveBoxIcon className="w-5 mr-1 text-black" />
                  <span className="text-sm text-black">{book.stock} in stock</span>
                </div>
              ) : (
                <div className="flex items-center">
                  <ArchiveBoxXMarkIcon className="w-5 mr-1 text-black" />
                  <span className="text-sm text-black">No Stock</span>
                </div>
              )}
            </div>
            <div className="flex items-center">
              <CurrencyRupeeIcon className="w-5 mr-0.5 text-black" />
              <span className="text-sm text-black">{book.sellPrice} to buy</span>
            </div>
          </div>
          <div className="mt-2 text-center">
            <p className="text-sm text-black font-medium">Rent for {book.rentPrice} INR per month</p>
            <p className="text-xs text-black">
              {book.isRented
                ? `Currently this book is rented by ${book?.renterIds?.length} customer`
                : `Currently no one has rented this book`}
            </p>
          </div>
          <AddToCart book={book} />
        </div>
      </div>
    </Link>
  )
}

export default BookCard;