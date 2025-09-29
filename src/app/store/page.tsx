import getAllBooks from "../lib/fake-data";
import BookList from "../ui/books/BookList";

const StorePage = () => {
  const books = getAllBooks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 px-2 py-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-black mb-2">Book Marketplace</h1>
            <p className="text-black text-lg">Find your next read, buy or rent from our curated collection.</p>
          </div>
          {/* Search bar UI only */}
          <div className="w-full md:w-96">
            <input
              type="text"
              placeholder="Search books..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              disabled
            />
          </div>
        </div>

        {/* Book grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((book: any) => (
            <div key={book.id} className="">
              <BookList books={[book]} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
  

export default StorePage;