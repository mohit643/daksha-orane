import { GiTakeMyMoney } from "react-icons/gi";
import CoursePageHeroSec from "../components/CoursesPage/CoursePageHeroSec";
import coursePage1 from "../Image/coursePage1.png";
import coursePageSec1 from "../Image/coursePageSec1.png";
import { FaGlobe } from "react-icons/fa";
import { SiSimpleanalytics } from "react-icons/si";
import { VscServerProcess } from "react-icons/vsc";
import { RiToolsFill } from "react-icons/ri";
import { FaBookBookmark } from "react-icons/fa6";
import CoursePageFeatuesSec from "../components/CoursesPage/CoursePageFeatuesSec";
import CoursePageMeetTrainers from "../components/CoursesPage/CoursePageMeetTrainers";

import mentor1 from "../Image/mentor1.png";
import mentor2 from "../Image/mentor2.png";
import CoursePageCertification from "../components/CoursesPage/CoursePageCertification";
import CoursePageSignUpForm from "../components/CoursesPage/CoursePageSignUpForm";
import ClientsLogos from "../components/ClientsLogos";
import FAQ from "../components/FAQ";
import CoursePageCurriculum from "../components/CoursesPage/CoursePageCurriculum";

const Fico = () => {
  const CoursePageHeroSecData = {
    image: coursePage1,
    backgroundImage: coursePageSec1,
    title: "Financial Mastery with SAP FICO",
    list: [
      "Fresh Graduates & Working Professionals",
      "4 Months Hybrid (Online + Offline)",
      "Top recruiters from TCS, Walmart, Infosys",
      "The batch starting date is 30 October 2024",
    ],
  };

  const featuresData = {
    title: "Empower Your Career With SAP FICO",
    section: [
      {
        title: "Strategic Financial Management",
        description:
          "Master strategic financial decision-making and process optimization with SAP FICO, elevating your organizational impact.",
        icon: <GiTakeMyMoney className=" p-1 text-white text-4xl" />,
      },
      {
        title: "Global Financial Compliance",
        description:
          "Navigate international financial regulations effortlessly, ensuring compliance and bolstering your organizational credibility.",
        icon: <FaGlobe className=" p-1 text-white text-4xl" />,
      },
      {
        title: "Advanced Reporting and Analytics",
        description:
          "Unlock real-time financial insights, providing valuable recommendations and contributing to informed business strategies with SAP FICO.",
        icon: <SiSimpleanalytics className=" p-1 text-white text-4xl" />,
      },
      {
        title: "Integrated Business Processes",
        description:
          "Seamlessly integrate financial processes into broader operations, driving efficiency and fostering collaboration across departments.",
        icon: <VscServerProcess className=" p-1 text-white text-4xl" />,
      },
      {
        title: "In-Depth SAP Configuration Skills",
        description:
          "Acquire expertise in customizing and optimizing SAP FICO, aligning the system perfectly with your organization's needs.",
        icon: <RiToolsFill className=" p-1 text-white text-4xl" />,
      },
      {
        title: "Career Advancement through Certification",
        description:
          "Propel your career with SAP FICO certification, standing out in the job market and opening doors to opportunities in finance, accounting, and consulting.",
        icon: <FaBookBookmark className=" p-1 text-white text-4xl" />,
      },
    ],
  };

  const trainersData = [
    {
      image: mentor1,
      title: "Hello there, I am Rohit!",
      description:
        "As an SAP FICO consultant with real-time experience, I provide online training with hands-on scenarios and documentation. In today's competitive market, it's important to choose the right institute or online class for your career advancement. Many promise a lot but fail to deliver on their commitments, leaving you unprepared for real-world scenarios and interviews.",
    },
    {
      image: mentor2,
      title: "Hello there, I am Manish Kumar.",
      description:
        "As an SAP FICO consultant with real-time experience, I provide online training with hands-on scenarios and documentation. In today's competitive market, it's important to choose the right institute or online class for your career advancement. Many promise a lot but fail to deliver on their commitments, leaving you unprepared for real-world scenarios and interviews.",
    },
  ];

  const showCertificationData = {
    description:
      "SAP training certifications are globally recognized and are a great way to validate your knowledge and experience for customers. Now is a great time to become a SAP certified professional—or update your existing certification. Choose from a variety of certifications related to FICO, including:",
    certifications: [
      "C TS4FI 2021 - SAP Certified Application Associate - SAP S/4HANA for Financial Accounting Associates (SAP S/4HANA 2021)",
      "P S4FIN 2021 - SAP Certified Application Professional - Financials in SAP S/4HANA for SAP ERP Finance Experts (SAP S/4HANA 2021) ",
    ],
  };

  const chapters = [
    {
      chapter: "Chapter 1",
      title: "SAP Introduction",
      description:
        "Get acquainted with SAP basics, project types, project initiation, and the Accelerated SAP (ASAP) methodology to kickstart your journey into SAP FICO.",
    },
    {
      chapter: "Chapter 2",
      title: "How to Install SAP",
      description:
        "Learn the essentials of SAP installation and navigation to set up your system for seamless use.",
    },
    {
      chapter: "Chapter 3",
      title: "Enterprise Structure",
      description:
        "Explore the organizational framework of SAP FICO, covering its components for effective business management.",
    },
    {
      chapter: "Chapter 4",
      title: "Basic Setting",
      description:
        "Master fundamental settings such as PPV, FYV, FSV, NR, DT, PK, and TG to lay the groundwork for SAP FICO configuration.",
    },
    {
      chapter: "Chapter 5",
      title: "GL Settings",
      description:
        "Dive into General Ledger settings, including chart of accounts, account groups, GL creation, and field control.",
    },
    {
      chapter: "Chapter 6",
      title: "Document Posting",
      description:
        "Understand the ins and outs of document posting, including transactions like F-02, FB50, document reversal, and various document-related processes.",
    },
    {
      chapter: "Chapter 7",
      title: "Foreign Currency Settings",
      description:
        "Navigate the complexities of foreign currency settings, covering introduction, configuration, transaction ratio logic, and quotation management.",
    },
    {
      chapter: "Chapter 8",
      title: "Account Payable",
      description:
        "Explore the world of accounts payable, from basic settings to vendor master data, invoice postings, down payments, and terms of payment.",
    },
    {
      chapter: "Chapter 9",
      title: "Withholding Tax/Direct Tax",
      description:
        "Understand the nuances of withholding tax, from introduction to configuration and testing.",
    },
    {
      chapter: "Chapter 10",
      title: "Account Receivable",
      description:
        "Master account receivable processes, covering configuration, customer master data, transaction postings, and dunning.",
    },
    {
      chapter: "Chapter 11",
      title: "Asset Accounting",
      description:
        "Learn asset accounting, including asset transactions, asset master data, and asset reporting in SAP.",
    },
    {
      chapter: "Chapter 12",
      title: "Bank Accounting",
      description:
        "Delve into bank accounting, focusing on the configuration and processes involved in managing bank transactions and balances.",
    },
    {
      chapter: "Chapter 13",
      title: "Cost Element Accounting",
      description:
        "Understand cost element accounting for the classification of costs in the SAP system and its impact on financial reporting.",
    },
    {
      chapter: "Chapter 14",
      title: "Cost Center Accounting",
      description:
        "Learn the ins and outs of cost center accounting, including cost allocation, reporting, and budgeting in SAP FICO.",
    },
    {
      chapter: "Chapter 15",
      title: "Internal Orders",
      description:
        "Master internal orders in SAP, including order types, settlements, and reporting to track internal costs effectively.",
    },
    {
      chapter: "Chapter 16",
      title: "Profit Center Accounting",
      description:
        "Learn about profit center accounting, covering profit center master data, allocations, and internal reporting structures.",
    },
    {
      chapter: "Chapter 17",
      title: "Profitability Analysis (CO-PA)",
      description:
        "Understand profitability analysis (CO-PA) for reporting and analyzing profitability across different dimensions in SAP.",
    },
    {
      chapter: "Chapter 18",
      title: "SAP FICO Reporting",
      description:
        "Explore various reporting tools and techniques in SAP FICO, focusing on financial reporting, cost reporting, and performance analysis.",
    },
  ];

  return (
    <div className="">
      <CoursePageHeroSec CoursePageHeroSecData={CoursePageHeroSecData} />
      <CoursePageFeatuesSec featuresData={featuresData} />
      <CoursePageMeetTrainers trainersData={trainersData} />
      <CoursePageCurriculum chapters={chapters} />
      <CoursePageCertification showCertificationData={showCertificationData} />
      <CoursePageSignUpForm />
      <ClientsLogos />
      <FAQ />
    </div>
  );
};

export default Fico;
