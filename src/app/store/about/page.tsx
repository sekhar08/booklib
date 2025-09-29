
const AboutPage = () => {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center bg-gray-900 py-6">
            <div className="absolute inset-0 bg-black bg-opacity-60 z-10" />
            <div className="relative z-20 flex flex-col items-center text-center px-4">
                <h1 className="text-4xl font-bold bg-fuchsia-500 bg-opacity-80 text-white px-4 py-2 rounded">About Us</h1>
                <p className="mt-4 text-lg text-gray-200 max-w-2xl">
                    Welcome to our Book Store! We are passionate about connecting readers with the perfect books. Our mission is to provide a diverse selection of books that cater to all tastes and interests. Whether you're looking for the latest bestseller, a classic novel, or a niche genre, we've got you covered. Our team is dedicated to offering excellent customer service and creating a welcoming environment for all book lovers. Thank you for choosing us as your go-to destination for all things books!
                </p>
            </div>
        </div>
    );
};

export default AboutPage;