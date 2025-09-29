import { getBookById } from "@/app/lib/fake-data";
import AddToCart from "@/app/ui/books/AddtoCart";
import BookDetails from "@/app/ui/books/BookDetails";


const  BookDetailsPage = async({ params }:any) => {

    const { id } = await params;
    const bookDetails = getBookById(id);


    return (
        <div>
            {bookDetails ? (
                <>
                    <BookDetails bookDetails={bookDetails} />
                    <div className="mt-4 border-rounded p-4 shadow">
                        <AddToCart book={bookDetails} />
                    </div>
                   
                </>
            ) : (
                <p>Book details not found.</p>
            )}
        </div>
        );
}

export default BookDetailsPage;