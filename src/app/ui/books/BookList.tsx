import BookCard from "./BookCard";

const BookList = ({ books }: any) => {
    return (
        <div>
            {
                books.map((book: any) => {
                    return (
                        <div key={book.id} className="border p-4 mb-4 rounded shadow">
                            <BookCard key={book.id} book={book} />
                        </div>
                    );
                })}
            </div>
    );
}

export default BookList;