import { FaLocationDot } from "react-icons/fa6";
import { BsSuitcaseLg } from "react-icons/bs";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { FiHeart } from "react-icons/fi";

const JobsSpecificationList = () => {
  const jobData = [
    {
      title: "business head f&b",
      location: "bangalore, karnataka",
      type: "permanent",
      posted: "16 october 2025",
    },
    {
      title: "senior manager - product research (private wealth)",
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
    {
      title: "software engineer - frontend",
      location: "pune, maharashtra",
      type: "permanent",
      posted: "18 october 2025",
    },
    {
      title: "data analyst",
      location: "gurugram, haryana",
      type: "contract",
      posted: "20 october 2025",
    },
    {
      title: "hr business partner",
      location: "mumbai, maharashtra",
      type: "permanent",
      posted: "22 october 2025",
    },
    {
      title: "marketing coordinator",
      location: "noida, uttar pradesh",
      type: "temporary",
      posted: "21 october 2025",
    },
    {
      title: "sales executive",
      location: "chennai, tamil nadu",
      type: "permanent",
      posted: "19 october 2025",
    },
    {
      title: "operations manager",
      location: "ahmedabad, gujarat",
      type: "permanent",
      posted: "17 october 2025",
    },
    {
      title: "backend developer",
      location: "remote, india",
      type: "contract",
      posted: "24 october 2025",
    },
    {
      title: "ui/ux designer",
      location: "bangalore, karnataka",
      type: "permanent",
      posted: "25 october 2025",
    },
    {
      title: "project coordinator",
      location: "kochi, kerala",
      type: "temporary",
      posted: "23 october 2025",
    },
    {
      title: "finance associate",
      location: "kolkata, west bengal",
      type: "permanent",
      posted: "18 october 2025",
    },
    {
      title: "procurement officer",
      location: "jaipur, rajasthan",
      type: "permanent",
      posted: "20 october 2025",
    },
    {
      title: "digital marketing specialist",
      location: "pune, maharashtra",
      type: "permanent",
      posted: "22 october 2025",
    },
    {
      title: "qa engineer",
      location: "hyderabad, telangana",
      type: "contract",
      posted: "23 october 2025",
    },
    {
      title: "network administrator",
      location: "chandigarh, india",
      type: "permanent",
      posted: "19 october 2025",
    },
    {
      title: "content writer",
      location: "remote, india",
      type: "temporary",
      posted: "25 october 2025",
    },
    {
      title: "customer support representative",
      location: "indore, madhya pradesh",
      type: "permanent",
      posted: "24 october 2025",
    },
    {
      title: "talent acquisition specialist",
      location: "mumbai, maharashtra",
      type: "permanent",
      posted: "20 october 2025",
    },
    {
      title: "assistant store manager",
      location: "lucknow, uttar pradesh",
      type: "permanent",
      posted: "21 october 2025",
    },
    {
      title: "mechanical engineer",
      location: "vadodara, gujarat",
      type: "contract",
      posted: "22 october 2025",
    },
    {
      title: "graphic designer",
      location: "bangalore, karnataka",
      type: "temporary",
      posted: "23 october 2025",
    },
    {
      title: "sales operations analyst",
      location: "delhi, india",
      type: "permanent",
      posted: "19 october 2025",
    },
    {
      title: "it support technician",
      location: "nagpur, maharashtra",
      type: "contract",
      posted: "18 october 2025",
    },
    {
      title: "training coordinator",
      location: "bhubaneswar, odisha",
      type: "permanent",
      posted: "21 october 2025",
    },
    {
      title: "field service engineer",
      location: "coimbatore, tamil nadu",
      type: "permanent",
      posted: "24 october 2025",
    },
    {
      title: "legal advisor",
      location: "gurugram, haryana",
      type: "contract",
      posted: "25 october 2025",
    },
    {
      title: "risk analyst",
      location: "mumbai, maharashtra",
      type: "permanent",
      posted: "26 october 2025",
    },
    {
      title: "product manager",
      location: "bangalore, karnataka",
      type: "permanent",
      posted: "26 october 2025",
    },
  ];

  return (
    <section className="bg-[#F8F7F3] text-[#0C1533] py-12 px-6 md:px-16">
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

export default JobsSpecificationList;
