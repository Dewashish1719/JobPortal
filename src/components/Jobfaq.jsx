import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "Do I need to have a resume to apply to jobs?",
    answer:
      "Yes, a resume is typically required for most job applications. It helps employers understand your skills, experience, and qualifications.",
  },
  {
    question: "How do I apply to jobs I'm interested in?",
    answer:
      "You can apply directly through our job portal. Simply click on the job listing, review the details, and click the 'Apply' button to submit your resume and information.",
  },
  {
    question: "I applied for a job and never heard back. What now?",
    answer:
      "Recruiters may take time to review all applications. If you haven’t heard back in a few weeks, you can follow up or apply to similar roles to increase your chances.",
  },
  {
    question: "Can I get an alert when a job I'm interested in is posted?",
    answer:
      "Yes! You can set up job alerts by subscribing with your email and job preferences. You'll receive notifications when matching jobs are posted.",
  },
  {
    question: "Can you help with my resume?",
    answer:
      "Yes, our career resources section offers tips and templates to help you build a professional resume that stands out to recruiters.",
  },
  {
    question: "Do you have any advice for job seekers?",
    answer:
      "Be clear about your goals, tailor your resume to each job, and prepare well for interviews. Consistency and persistence are key to success.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col md:flex-row items-start justify-between w-full max-w-6xl mx-auto py-16 px-6 md:px-12">
      <h2 className="text-2xl md:text-4xl text-[#101F41]">FAQs</h2>

      <div className="w-full md:w-3/4 divide-y divide-gray-300">
        {faqs.map((faq, index) => (
          <div key={index} className="py-6">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center text-left text-[1.25rem] font-medium text-[#101F41] focus:outline-none"
            >
              <span>{faq.question}</span>
              <FaChevronDown
                className={`transform transition-transform duration-300 text-blue-600 ${
                  activeIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                activeIndex === index ? "max-h-[500px] mt-3" : "max-h-0"
              }`}
            >
              <p className="text-[1rem] text-gray-700 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
