import JobSearchBar from "../components/JobSearch.jsx";
import JobOptions from "../components/JobOptions.jsx";
import JobCategories from "../components/JobCategories.jsx";
import JobsNearby from "../components/JobsNearby";
import Newsletter from "../components/Newsletter";
function HomePage() {
  return (
    <>
      <div className="pt-15">
        <JobSearchBar />
      </div>
      <JobOptions />
      <div className="p-10 ml-10 mr-10">
        <JobCategories />
      </div>
      <JobsNearby />
      <Newsletter />
    </>
  );
}
export default HomePage;
