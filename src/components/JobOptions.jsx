const JobOptions = () => {
  return (
    <div className="p-20 flex bg-amber-50">
      <div className="mb-8 w-70 mr-8">
        <h2 className="text-2xl sm:text-3xl text-slate-900">
          are you a job seeker? choose the appropriate option based on your
          needs.
        </h2>
      </div>

      <div className="lg:col-span-2 items-start">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
          <li className="py-4 border-b border-gray-300">
            <a className="block text-3xl hover:text-blue-600 cursor-pointer transition-colors duration-200">
              submit your resume
            </a>
          </li>

          <li className="py-4 border-b border-gray-300">
            <a className="block text-3xl hover:text-blue-600 cursor-pointer transition-colors duration-200">
              refer a friend
            </a>
          </li>

          <li className="py-4 border-b border-gray-300">
            <a className="block text-3xl hover:text-blue-600 cursor-pointer transition-colors duration-200">
              apply for trending jobs
            </a>
          </li>

          <li className="py-4 border-b border-gray-300">
            <a className="block text-3xl hover:text-blue-600 cursor-pointer transition-colors duration-200">
              view all current job openings
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default JobOptions;
