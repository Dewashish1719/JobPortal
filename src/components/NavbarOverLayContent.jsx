const NavbarOverLayContent = ({ navbarOverlayData }) => {
  return (
    <div className="fixed top-[90px] left-0 w-full bg-white shadow-lg z-50 overflow-y-auto">
      <div className="flex px-25 py-7">
        {navbarOverlayData.map((item, index) => (
          <div key={index} className="flex flex-col mr-12">
            {item.map((data, i) => (
              <span
                key={i}
                className="text-xl text-gray-500 hover:text-blue-600 cursor-pointer mb-2"
              >
                {data.label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NavbarOverLayContent;
