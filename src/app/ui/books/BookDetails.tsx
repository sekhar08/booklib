
import Link from "next/link";

const BookDetails = ({ bookDetails }: { bookDetails: any }) => {
    if (!bookDetails) {
        return (
            <div className="relative w-full max-w-2xl mx-auto">
                <div className="absolute -top-8 left-0 w-full flex justify-start">
                    <Link href="/store">
                        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition-all duration-200">
                            ← Back to Store
                        </button>
                    </Link>
                </div>
                <div className="bg-white rounded-2xl shadow-xl p-8 mt-16 text-center">
                    <h2 className="text-2xl font-bold text-red-500">Book not found.</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full max-w-2xl mx-auto">
            {/* Back to Store Button */}
            <div className="absolute -top-8 left-0 w-full flex justify-start">
                <Link href="/store">
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition-all duration-200">
                        ← Back to Store
                    </button>
                </Link>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col md:flex-row gap-8 items-center md:items-start animate-fade-in pt-24 mt-8">
                <div className="flex-shrink-0 flex items-center justify-center w-full md:w-1/3">
                    <img
                        src={bookDetails.cover}
                        alt={bookDetails.title}
                        className="rounded-lg object-contain bg-gray-100 shadow-md border border-gray-200"
                        style={{ width: '220px', height: '320px', objectFit: 'contain' }}
                    />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                    <h2 className="text-3xl font-extrabold text-black mb-2">{bookDetails.title}</h2>
                    <p className="mb-1 text-black"><span className="font-semibold">Author:</span> {bookDetails.author}</p>
                    <p className="mb-1 text-black"><span className="font-semibold">Genre:</span> {bookDetails.genre}</p>
                    <p className="mb-1 text-black"><span className="font-semibold">Stock:</span> {bookDetails.stock > 0 ? `${bookDetails.stock} available` : 'Out of stock'}</p>
                    <p className="mb-1 text-black"><span className="font-semibold">Buy Price:</span> ₹{bookDetails.sellPrice}</p>
                    <p className="mb-1 text-black"><span className="font-semibold">Rent Price:</span> ₹{bookDetails.rentPrice} / month</p>
                    <p className="mt-2 text-black text-base leading-relaxed">{bookDetails.description}</p>
                </div>
            </div>
        </div>
    );
}

export default BookDetails;