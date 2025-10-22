const Newsletter = () => {
  return (
    <>
      <div className="bg-[#101F41] py-20 px-4 sm:px-8 lg:px-16 flex">
        <div>
          <span className="text-white text-6xl">reach out to us</span>
          <br />
          <span className="text-blue-600 text-6xl">
            do you have a request? feel free to <br />
            contact us.
          </span>
        </div>
        <div className="pl-30 pt-20">
          <span className="text-white border border-white rounded-s p-5 text-xl hover:bg-white cursor-pointer hover:text-black">
            contact us
          </span>
        </div>
      </div>
      <div className="bg-white text-black py-16 px-6 sm:px-12 lg:px-24 flex flex-col items-center text-center rounded-2xl shadow-lg">
        <h2 className="text-3xl sm:text-5xl font-medium mb-4">
          Subscribe to our Newsletter
        </h2>
        <p className="text-gray-500 mb-8 max-w-2xl">
          Stay updated with the latest job postings, career advice, and company
          news. We send updates only once a week — no spam, promise!
        </p>
        <form className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email address"
            className="px-5 py-3 rounded-s w-full sm:w-96 text-black focus:outline-none"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition-all text-white font-semibold px-8 py-3 rounded-s"
          >
            Subscribe
          </button>
        </form>
      </div>
    </>
  );
};

export default Newsletter;
