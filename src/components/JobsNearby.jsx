import { Link } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import { BsSuitcaseLg } from "react-icons/bs";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { FiHeart } from "react-icons/fi";

const JobsNearby = () => {
  const jobData = [
    {
      title: "business head f&b",
      location: "bangalore, karnataka",
      type: "permanent",
      posted: "16 october 2025",
    },
    {
      title: "senior manager -product research (private wealth)",
      location: "hyderabad, telangana",
      type: "permanent",
      posted: "16 october 2025",
    },
    {
      title: "management trainee",
      location: "bidadi, karnataka",
      type: "permanent",
      posted: "16 october 2025",
    },
  ];

  return (
    <section className="bg-[#F8F7F3] text-[#0C1533] py-12 px-6 md:px-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h2 className="text-3xl font-semibold mb-2">
            jobs nearby: explore opportunities in your area.
          </h2>
          <p className="text-gray-500">
            search for jobs in specific locations and make it the closest thing
            to working from home.
          </p>
        </div>

        <button className="mt-4 md:mt-0 text-blue-700 font-medium hover:underline">
          <Link to="/jobs">see all jobs</Link>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {jobData.map((job, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-500 transition-all duration-200 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-blue-700 font-medium text-lg leading-snug cursor-pointer hover:underline">
                {job.title}
              </h3>
              <FiHeart className="text-gray-400 text-xl cursor-pointer hover:text-blue-500" />
            </div>

            <div className="mt-4 space-y-2 text-gray-700">
              <div className="flex items-center gap-2">
                <FaLocationDot className="text-gray-500" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <BsSuitcaseLg className="text-gray-500" />
                <span>{job.type}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center text-gray-500 text-sm">
              <p>posted {job.posted}</p>
              <HiOutlineInformationCircle className="text-lg" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JobsNearby;
