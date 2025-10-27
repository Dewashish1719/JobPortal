import { FaArrowDown } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

const JobMail = () => {
  return (
    <div className="bg-[#f8b307] w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16">
      <div className="text-left max-w-xl">
        <h2 className="text-5xl font-semibold text-[#0e163d] mb-4 leading-tight">
          let similar jobs come to you
        </h2>
        <p className="text-[#0e163d] text-lg mb-8">
          we will keep you updated when we have similar job postings.
        </p>
        <button className="bg-[#0e163d] text-white px-6 py-3 rounded-md hover:bg-[#161e46] transition">
          set a saved search & alert
        </button>
      </div>

      <div className="relative mt-12 md:mt-0 flex flex-col items-center justify-center">
        <FaArrowDown className="text-[#0e163d] text-8xl mb-6" />
        <div className="bg-[#1e73e8] p-10 rounded-3xl">
          <IoMail className="text-white text-[200px]" />
        </div>
      </div>
    </div>
  );
};

export default JobMail;
