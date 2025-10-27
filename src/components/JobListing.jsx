import JobSpecificationList from "../components/JobSpecificationList";
import JobSearchBar from "../components/JobSearch";
import JobFilter from "../components/JobFilter";
import FAQSection from "../components/Jobfaq";
import JobMail from "../components/JobMail";
import JobBrowse from "../components/JobBrowse";
const jobs = () => {
  return (
    <>
      <div className="pt-15">
        <JobSearchBar />
      </div>
      <JobFilter />
      <JobSpecificationList />
      <FAQSection />
      <JobMail />
      <JobBrowse />
    </>
  );
};

export default jobs;
