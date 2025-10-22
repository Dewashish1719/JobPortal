const JobSearchBar = () => {
  return (
    <div className="bg-[#101F41] text-white py-20 px-4 sm:px-8 lg:px-16">
      <h1 className="text-6xl font-medium mb-10">partner for talent.</h1>

      <form className="flex flex-col md:flex-row md:items-end gap-3 md:gap-4 mb-5">
        <div className="flex flex-col flex-grow">
          <label className="text-m mb-2">search for</label>
          <input
            type="text"
            placeholder="job title or keyword"
            className="p-4 h-14 text-base rounded-md border bg-white border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col flex-grow">
          <label className="text-m mb-2">where?</label>
          <input
            type="text"
            placeholder="location or postcode"
            className="p-4 h-14 text-base rounded-md border bg-white border-gray-300 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col w-full md:w-auto">
          <label className="text-m mb-2">range</label>
          <div className="relative">
            <select
              className="p-4 h-14 w-full text-base rounded-md border border-gray-300 text-gray-800 appearance-none bg-white pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              defaultValue="10km"
            >
              <option value="10km">10 km</option>
              <option value="25km">25 km</option>
              <option value="50km">50 km</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-blue-500">
              <svg
                className="fill-current h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold h-14 px-8 rounded-md transition-colors w-full md:w-auto mt-4 md:mt-0"
        >
          search 1681 jobs
        </button>
      </form>
    </div>
  );
};
export default JobSearchBar;
