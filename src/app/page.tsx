import Image from "next/image";
import Link from "next/link";
import { SparklesIcon } from "@heroicons/react/16/solid";
import backgroundImage from "../../public/home/book-bg.png";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-gray-900 py-6">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Background"
          fill
          className="object-cover w-full h-full blur-sm"
          priority
        />
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60 z-10" />
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center">
        <div>
          <h1 className="text-4xl font-bold bg-fuchsia-500 bg-opacity-80 text-white px-4 py-2 rounded">Welcome to the Book Store</h1>
          <p className="mt-4 text-lg text-gray-200 text-center">
            <SparklesIcon className="inline-block w-6 h-6 mr-2 text-fuchsia-300 animate-pulse" />
            Discover a world of books at your fingertips.
          </p>
        </div>
        <div>
          <Link href="/store">
            <button className="mt-6 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
              Explore Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
