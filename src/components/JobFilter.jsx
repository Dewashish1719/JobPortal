import { useState, useRef, useEffect } from "react";
import { BsHeart, BsPerson } from "react-icons/bs";
import { SlArrowDown } from "react-icons/sl";

const JobsFilter = () => {
  const [activeFilter, setActiveFilter] = useState(null);
  const [sort, setSort] = useState("date");
  const popupRef = useRef(null);

  useEffect(() => {
    if (activeFilter) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [activeFilter]);

  const closePopup = () => setActiveFilter(null);

  const renderButtons = () => (
    <div className="flex justify-between p-4">
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
        show 1670 jobs
      </button>
      <button className="text-gray-500 hover:underline text-m">
        clear filter
      </button>
    </div>
  );

  const renderLocationFilter = (withButtons = true) => (
    <div>
      <label className="text-m text-gray-600">where</label>
      <input
        type="text"
        placeholder="city, state or postcode"
        className="w-full mt-1 p-2 border rounded-md focus:outline-none "
      />
      <label className="text-m text-gray-600 mt-4 block">range</label>
      <select className="w-full mt-1 p-2 border rounded-md focus:outline-none">
        <option>10 km</option>
        <option>20 km</option>
        <option>50 km</option>
        <option>100 km</option>
      </select>
      {withButtons && renderButtons()}
    </div>
  );

  const renderJobTypeFilter = (withButtons = true) => (
    <div>
      <label className="text-m text-gray-600 mb-2 block">
        type of employment
      </label>
      <div className="flex flex-col gap-2">
        <label className="flex items-center space-x-2">
          <input type="checkbox" />
          <span className="text-m text-gray-700">Permanent</span>
        </label>
        <label className="flex items-center space-x-2">
          <input type="checkbox" />
          <span className="text-m text-gray-700">Temporary</span>
        </label>
      </div>
      {withButtons && renderButtons()}
    </div>
  );

  const renderProfessionalFieldFilter = (withButtons = true) => (
    <div>
      <label className="text-m">specialism</label>
      <select className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500">
        <option>Software Development</option>
        <option>Design</option>
        <option>Marketing</option>
        <option>Human Resources</option>
        <option>Finance</option>
        <option>Sales</option>
        <option>Operations</option>
        <option>Customer Support</option>
        <option>Engineering</option>
        <option>Healthcare</option>
      </select>
      {withButtons && renderButtons()}
    </div>
  );

  const renderAllFilters = () => (
    <div className="p-5">
      {renderLocationFilter(false)}
      <div className="border-t border-gray-300 m-5" />
      {renderJobTypeFilter(false)}
      <div className="border-t border-gray-300 m-5" />
      {renderProfessionalFieldFilter(false)}
    </div>
  );

  const renderPopupContent = () => {
    switch (activeFilter) {
      case "location":
        return renderLocationFilter();
      case "jobType":
        return renderJobTypeFilter();
      case "field":
        return renderProfessionalFieldFilter();
      case "all":
        return renderAllFilters();
      default:
        return null;
    }
  };

  return (
    <>
      <div className="flex py-5 px-15 justify-between items-center w-full">
        <div className="text-3xl font-normal text-gray-800">
          1670 jobs found for you.
        </div>
        <div className="flex items-center">
          <select
            className="border rounded-md px-2 py-1 text-m focus:outline-none"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="date">sort: date</option>
            <option value="relevance">sort: relevance</option>
          </select>
        </div>
      </div>
      <div className=" bg-gray-50 border-b border-gray-200 mb-5 px-15 flex flex-row justify-between">
        <div className="flex flex-wrap gap-2 mt-5 relative items-center">
          <span className="mr-5">filter:</span>
          {[
            { id: "location", label: "location" },
            { id: "jobType", label: "job types" },
            { id: "field", label: "professional field" },
            { id: "all", label: "all filters" },
          ].map((btn) => (
            <div key={btn.id} className="relative">
              <button
                onClick={() =>
                  setActiveFilter(activeFilter === btn.id ? null : btn.id)
                }
                className={`px-4 py-2 border rounded-full text-gray-700 flex items-center justify-center gap-2 hover:cursor-pointer transition ${
                  activeFilter === btn.id ? "text-blue-600" : ""
                }`}
              >
                {btn.label} <SlArrowDown />
              </button>

              {activeFilter === btn.id && (
                <>
                  <div
                    onClick={closePopup}
                    className="fixed inset-0 bg-black/40 backdrop-blur-[1px] z-40"
                  ></div>

                  <div
                    ref={popupRef}
                    className={`${
                      activeFilter === "all"
                        ? "fixed top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] max-h-[70vh]" // smaller centered modal
                        : "absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[340px] max-h-[80vh]" // dropdown for others
                    } bg-[#f8f7f3] shadow-[0_4px_16px_rgba(0,0,0,0.15)] rounded-xl z-50 border border-gray-200 flex flex-col`}
                    style={{
                      marginTop: activeFilter === "all" ? "0" : "auto",
                    }}
                  >
                    {activeFilter !== "all" && (
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#f8f7f3] rotate-45 border-l border-t border-gray-200"></div>
                    )}

                    <div className="flex text-2xl justify-between items-center px-10 pt-4 pb-2 border-b border-gray-200">
                      <h3 className="font-semibold text-gray-800 capitalize">
                        {activeFilter === "all"
                          ? "All Filters"
                          : activeFilter.replace(/([A-Z])/g, " $1")}
                      </h3>
                      <button
                        onClick={closePopup}
                        className="text-gray-600 hover:text-red-500 text-2xl"
                      >
                        ×
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-5 py-4">
                      {renderPopupContent()}
                    </div>

                    {activeFilter === "all" && (
                      <div className="sticky border-t border-gray-200 px-10 py-4 bg-[#f8f7f3] rounded-b-xl">
                        {renderButtons()}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-5">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
            save this search & get alerts
          </button>
          <BsHeart className="cursor-pointer hover:text-blue-600 text-lg" />
          <BsPerson className="cursor-pointer hover:text-blue-600 text-lg" />
        </div>
      </div>
    </>
  );
};

export default JobsFilter;
