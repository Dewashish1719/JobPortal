import { useState } from "react";
import { useEffect } from "react";
import { SlArrowDown } from "react-icons/sl";
import { SlArrowUp } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";
import randstadLogo from "../assets/randstadLogo.png";
import NavbarOverLayContent from "../components/NavbarOverLayContent.jsx";

const Navbar = () => {
  let tempNavbarLayoutData = [
    {
      label: "find a job",
      isActive: false,
      overlayData: [
        [
          { label: "job search", path: "testpath" },
          { label: "submit your cv", path: "testpath" },
          { label: "contract roles", path: "testpath" },
          { label: "current job openings", path: "testpath" },
          { label: "cxo roles", path: "testpath" },
          { label: "job fairs", path: "testpath" },
          { label: "permanent roles", path: "testpath" },
        ],

        [
          { label: "operational jobs", path: "testpath" },
          { label: "engineering", path: "testpath" },
          { label: "manufacturing", path: "testpath" },
          { label: "supply chain & logistics", path: "testpath" },
        ],
        [
          { label: "professional jobs", path: "testpath" },
          { label: "banking sales", path: "testpath" },
          { label: "education", path: "testpath" },
          { label: "finance & accounting", path: "testpath" },
          { label: "healthcare", path: "testpath" },
          { label: "hr & admin support", path: "testpath" },
          { label: "ites/gcc", path: "testpath" },
          { label: "legal & compliance", path: "testpath" },
          { label: "sales & marketing", path: "testpath" },
        ],
        [
          { label: "work with randstad", path: "testpath" },
          { label: "join our team", path: "testpath" },
          { label: "my randstad", path: "testpath" },
          { label: "refer a friend", path: "testpath" },
        ],
        [
          { label: "work with randstad", path: "testpath" },
          { label: "join our team", path: "testpath" },
          { label: "my randstad", path: "testpath" },
          { label: "refer a friend", path: "testpath" },
        ],
        [
          { label: "work with randstad", path: "testpath" },
          { label: "join our team", path: "testpath" },
          { label: "my randstad", path: "testpath" },
          { label: "refer a friend", path: "testpath" },
        ],
      ],
    },
    {
      label: "for talent",
      isActive: false,
      overlayData: [
        [
          { label: "operational", path: "testpath" },
          { label: "engineering", path: "testpath" },
          { label: "manufacturing", path: "testpath" },
          { label: "supply change & logistics", path: "testpath" },
        ],
        [
          { label: "professional jobs", path: "testpath" },
          { label: "banking sales", path: "testpath" },
          { label: "education", path: "testpath" },
          { label: "finance & accounting", path: "testpath" },
          { label: "healthcare", path: "testpath" },
          { label: "hr & admin support", path: "testpath" },
          { label: "ites/gcc", path: "testpath" },
          { label: "legal & compliance", path: "testpath" },
          { label: "sales & marketing", path: "testpath" },
        ],
        [
          { label: "work with randstad", path: "testpath" },
          { label: "join our team", path: "testpath" },
          { label: "my randstad", path: "testpath" },
          { label: "refer a friend", path: "testpath" },
        ],
      ],
    },
    {
      label: "for employer",
      isActive: false,
      overlayData: [
        [
          { label: "operational", path: "testpath" },
          { label: "engineering", path: "testpath" },
          { label: "manufacturing", path: "testpath" },
          { label: "supply change & logistics", path: "testpath" },
        ],
        [
          { label: "professional jobs", path: "testpath" },
          { label: "banking sales", path: "testpath" },
          { label: "education", path: "testpath" },
          { label: "finance & accounting", path: "testpath" },
          { label: "healthcare", path: "testpath" },
          { label: "hr & admin support", path: "testpath" },
          { label: "ites/gcc", path: "testpath" },
          { label: "legal & compliance", path: "testpath" },
          { label: "sales & marketing", path: "testpath" },
        ],
        [
          { label: "work with randstad", path: "testpath" },
          { label: "join our team", path: "testpath" },
          { label: "my randstad", path: "testpath" },
          { label: "refer a friend", path: "testpath" },
        ],
      ],
    },
    {
      label: "resources",
      isActive: false,
      overlayData: [
        [
          { label: "operational", path: "testpath" },
          { label: "engineering", path: "testpath" },
          { label: "manufacturing", path: "testpath" },
          { label: "supply change & logistics", path: "testpath" },
        ],
        [
          { label: "professional jobs", path: "testpath" },
          { label: "banking sales", path: "testpath" },
          { label: "education", path: "testpath" },
          { label: "finance & accounting", path: "testpath" },
          { label: "healthcare", path: "testpath" },
          { label: "hr & admin support", path: "testpath" },
          { label: "ites/gcc", path: "testpath" },
          { label: "legal & compliance", path: "testpath" },
          { label: "sales & marketing", path: "testpath" },
        ],
        [
          { label: "work with randstad", path: "testpath" },
          { label: "join our team", path: "testpath" },
          { label: "my randstad", path: "testpath" },
          { label: "refer a friend", path: "testpath" },
        ],
      ],
    },
    {
      label: "about us",
      isActive: false,
      overlayData: [
        [
          { label: "operational", path: "testpath" },
          { label: "engineering", path: "testpath" },
          { label: "manufacturing", path: "testpath" },
          { label: "supply change & logistics", path: "testpath" },
        ],
        [
          { label: "professional jobs", path: "testpath" },
          { label: "banking sales", path: "testpath" },
          { label: "education", path: "testpath" },
          { label: "finance & accounting", path: "testpath" },
          { label: "healthcare", path: "testpath" },
          { label: "hr & admin support", path: "testpath" },
          { label: "ites/gcc", path: "testpath" },
          { label: "legal & compliance", path: "testpath" },
          { label: "sales & marketing", path: "testpath" },
        ],
        [
          { label: "work with randstad", path: "testpath" },
          { label: "join our team", path: "testpath" },
          { label: "my randstad", path: "testpath" },
          { label: "refer a friend", path: "testpath" },
        ],
      ],
    },
  ];

  let [navbarLayoutData, setNavbarLayoutData] = useState(tempNavbarLayoutData);
  let [activeNavBarLayoutData, setactiveNavBarLayoutData] = useState(null);

  useEffect(() => {
    if (activeNavBarLayoutData) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeNavBarLayoutData]);

  const toggleActive = (oNavbarData) => {
    const navbarLabel = oNavbarData.label;
    setNavbarLayoutData((navbarLayoutData) => {
      return navbarLayoutData.map((item) =>
        item.label === navbarLabel
          ? { ...item, isActive: !item.isActive }
          : { ...item, isActive: false }
      );
    });
    setactiveNavBarLayoutData(
      oNavbarData.isActive ? null : oNavbarData.overlayData
    );
  };
  return (
    <div className="">
      <nav className="fixed top-0 left-0 w-full bg-white text-black px-25 py-7 flex justify-between items-center shadow-md z-50">
        <img src={randstadLogo} alt="Randstad Logo" className="h-7 w-auto" />
        <div>
          <ul className="flex space-x-6 text-gray-500">
            {navbarLayoutData.map((oNavbarData, index) => (
              <li
                className="flex hover:text-black"
                key={oNavbarData.label}
                onClick={() => toggleActive(oNavbarData)}
              >
                <button
                  className={`px-3 py-2 rounded 
              `}
                >
                  {oNavbarData.label}
                </button>
                <button>
                  {oNavbarData.isActive ? <SlArrowUp /> : <SlArrowDown />}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center space-x-2 hover:text-black">
          <CgProfile className="text-2xl text-gray-600 " />
          <button className="bg-white rounded-lg text-gray-600 hover:underline">
            my randstad
          </button>
        </div>
      </nav>
      <div>
        {activeNavBarLayoutData ? (
          <NavbarOverLayContent navbarOverlayData={activeNavBarLayoutData} />
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default Navbar;
