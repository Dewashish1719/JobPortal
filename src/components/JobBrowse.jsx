import React, { useState } from "react";

const jobCategories = [
  {
    title: "construction",
    jobs: [
      "electrician",
      "general labor",
      "machine operator",
      "maintenance technician",
      "mechanic",
    ],
    moreJobs: ["painter", "plumber", "welder", "site supervisor", "carpenter"],
  },
  {
    title: "accounting & finance",
    jobs: [
      "accounts receivable",
      "bank teller",
      "bookkeeper",
      "broker",
      "contract administrator",
    ],
    moreJobs: ["finance analyst", "tax consultant", "auditor", "loan officer"],
  },
  {
    title: "healthcare",
    jobs: [
      "chemist",
      "healthcare technician",
      "medical assistant",
      "medical billing",
      "medical coder",
    ],
    moreJobs: ["nurse", "pharmacist", "lab technician", "radiologist"],
  },
  {
    title: "administration",
    jobs: [
      "admin",
      "data entry",
      "executive assistant",
      "front desk",
      "mail clerk",
    ],
    moreJobs: [
      "office manager",
      "receptionist",
      "scheduler",
      "project coordinator",
    ],
  },
  {
    title: "IT",
    jobs: ["data analyst", "design engineer", "design", "devops engineer"],
    moreJobs: [
      "frontend developer",
      "backend developer",
      "full stack engineer",
      "QA tester",
    ],
  },
  {
    title: "marketing",
    jobs: ["product management", "writer", "all marketing jobs"],
    moreJobs: ["seo specialist", "content strategist", "social media manager"],
  },
  {
    title: "production",
    jobs: [
      "forklift operator",
      "jobs hiring immediately",
      "laborer",
      "logistics",
    ],
    moreJobs: ["production planner", "machine operator", "quality checker"],
  },
  {
    title: "sales",
    jobs: ["business manager", "buyer", "csr", "entry level recruiter"],
    moreJobs: ["sales representative", "territory manager", "retail associate"],
  },
];

const JobBrowse = () => {
  const [expanded, setExpanded] = useState({});

  const toggleShowMore = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="px-20 py-16 bg-white">
      <h2 className="text-3xl font-semibold text-[#0c2259] mb-10">
        browse jobs
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        {jobCategories.map((category, index) => (
          <div key={index}>
            <h3 className="text-lg font-semibold text-gray-900 capitalize mb-3">
              {category.title}
            </h3>
            <ul className="space-y-2">
              {category.jobs.map((job, i) => (
                <li
                  key={i}
                  className="text-blue-600 hover:underline cursor-pointer"
                >
                  {job}
                </li>
              ))}

              {expanded[index] &&
                category.moreJobs.map((job, j) => (
                  <li
                    key={j}
                    className="text-blue-600 hover:underline cursor-pointer"
                  >
                    {job}
                  </li>
                ))}

              <li
                className="text-blue-600 font-medium hover:underline cursor-pointer"
                onClick={() => toggleShowMore(index)}
              >
                {expanded[index] ? "show less (-)" : "show more (+)"}
              </li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobBrowse;
