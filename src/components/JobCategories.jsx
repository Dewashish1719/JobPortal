const JobCategories = () => {
  let jobCategoriesData = [
    {
      header: "business management",
      links: [
        {
          label: "business and administrative services managers (81)",
          path: "/jobs/business-admin-managers",
        },
        { label: "managing directors (37)", path: "/jobs/managing-directors" },
        { label: "all jobs (118)", path: "/jobs/business-management" },
      ],
    },
    {
      header: "finance",
      links: [
        {
          label: "accountants and bookkeepers (29)",
          path: "/jobs/accountants",
        },
        { label: "financial advisers (4)", path: "/jobs/financial-advisers" },
        { label: "financial clerks (6)", path: "/jobs/financial-clerks" },
        {
          label: "financial specialists and economists (76)",
          path: "/jobs/financial-specialists",
        },
        { label: "all jobs (115)", path: "/jobs/finance" },
      ],
    },
    {
      header: "it",
      links: [
        {
          label: "database and network specialists (68)",
          path: "/jobs/network-specialists",
        },
        { label: "it managers (29)", path: "/jobs/it-managers" },
        { label: "it user support specialists (33)", path: "/jobs/it-support" },
        {
          label: "software and application developers (144)",
          path: "/jobs/software-developers",
        },
        { label: "all jobs (274)", path: "/jobs/it" },
      ],
    },
    {
      header: "marketing communications",
      links: [
        {
          label: "marketing, communications and pr managers (29)",
          path: "/jobs/marketing-managers",
        },
        {
          label: "marketing- and pr consultants (49)",
          path: "/jobs/marketing-consultants",
        },
        { label: "all jobs (78)", path: "/jobs/marketing-communications" },
      ],
    },
    {
      header: "mechanical- and industrial engineers",
      links: [
        {
          label:
            "technicians and engineers -industry and mechanical engineering (55)",
          path: "/jobs/mechanical-technicians",
        },
        {
          label: "all jobs (55)",
          path: "/jobs/mechanical-industrial-engineers",
        },
      ],
    },
    {
      header: "remote customer service",
      links: [
        {
          label: "commercial customer service workers (39)",
          path: "/jobs/commercial-customer-service",
        },
        {
          label: "customer service workers (24)",
          path: "/jobs/customer-service-workers",
        },
        { label: "all jobs (63)", path: "/jobs/remote-customer-service" },
      ],
    },
    {
      header: "sales & marketing",
      links: [
        {
          label: "business service providers (3)",
          path: "/jobs/business-service-providers",
        },
        { label: "buyers (19)", path: "/jobs/buyers" },
        {
          label: "commerce and sales managers (49)",
          path: "/jobs/sales-managers",
        },
        { label: "all jobs (74)", path: "/jobs/sales-marketing" },
      ],
    },
    {
      header: "warehouse",
      links: [
        {
          label: "logistics employees & workers (22)",
          path: "/jobs/logistics-employees",
        },
        { label: "logistics managers (52)", path: "/jobs/logistics-managers" },
        { label: "all jobs (74)", path: "/jobs/warehouse" },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl sm:text-4xl font-normal mb-12 text-slate-900">
        explore over <strong className="font-bold">1577 jobs</strong> with
        randstad.
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-12">
        {jobCategoriesData.map((category, index) => (
          <div key={index} className="flex flex-col">
            <h3 className="text-lg font-semibold mb-3 leading-tight uppercase text-black">
              {category.header}
            </h3>

            <ul className="space-y-1">
              {category.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <a
                    href={link.path}
                    className="text-sm text-gray-700 hover:text-blue-600 transition-colors duration-200 block leading-snug"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobCategories;
