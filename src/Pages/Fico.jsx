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
import CoursePageVideoSection from "../components/CoursesPage/CoursePageVideoSection";
import vidUrl from "../Image/video.mp4";
import CoursePageMentors from "../components/CoursesPage/CoursePageMentors";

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
      title: "Overview of ERP Systems and SAP",
      description:
        "Understand the fundamentals of ERP, the role of SAP in businesses, and how SAP ERP integrates various business processes to optimize operations.",
    },
    {
      chapter: "Chapter 2",
      title: "SAP FICO Module Overview",
      description:
        "Learn the role and key functionalities of SAP FICO, including its integration with other modules to manage financial operations seamlessly.",
    },
    {
      chapter: "Chapter 3",
      title: "Organizational Structure in Financial Accounting",
      description:
        "Explore how to set up company codes, business areas, and segments to organize and manage financial data effectively in SAP.",
    },
    {
      chapter: "Chapter 4",
      title: "Chart of Accounts (COA)",
      description:
        "Define and configure the Chart of Accounts, a fundamental setup that categorizes all financial transactions in SAP.",
    },
    {
      chapter: "Chapter 5",
      title: "Configuring General Ledger (GL) Accounts",
      description:
        "Gain insights into the structure and configuration of GL accounts for accurate recording of financial transactions.",
    },
    {
      chapter: "Chapter 6",
      title: "Journal Entries and Posting Transactions",
      description:
        "Learn the process of posting manual and automated journal entries, ensuring precise documentation of business transactions.",
    },
    {
      chapter: "Chapter 7",
      title: "Financial Closing and Reporting",
      description:
        "Understand the monthly and annual financial closing processes, including adjustments and period-end reporting.",
    },
    {
      chapter: "Chapter 8",
      title: "Vendor Master Data Management",
      description:
        "Master the setup and maintenance of vendor data, ensuring streamlined purchasing and accurate records in Accounts Payable.",
    },
    {
      chapter: "Chapter 9",
      title: "Invoice and Payment Processes",
      description:
        "Explore the processes involved in managing vendor invoices, payment scheduling, and terms for timely payments.",
    },
    {
      chapter: "Chapter 10",
      title: "Automatic Payment Program (APP)",
      description:
        "Automate mass payments by configuring the APP, enabling efficient bulk transactions for vendor payments.",
    },
    {
      chapter: "Chapter 11",
      title: "Customer Master Data Management",
      description:
        "Learn to manage customer data for effective credit control and streamlined billing in Accounts Receivable.",
    },
    {
      chapter: "Chapter 12",
      title: "Invoice Processing and Receivables Management",
      description:
        "Understand how to create, track, and manage customer invoices, credit terms, and collection procedures.",
    },
    {
      chapter: "Chapter 13",
      title: "Dunning Procedures and Collection Management",
      description:
        "Set up and execute automated dunning for overdue accounts, enhancing the efficiency of receivables management.",
    },
    {
      chapter: "Chapter 14",
      title: "Asset Master Data Setup",
      description:
        "Configure asset master records to track and manage physical assets throughout their lifecycle.",
    },
    {
      chapter: "Chapter 15",
      title: "Asset Life Cycle Management",
      description:
        "Learn the stages of asset lifecycle, including acquisition, transfer, and retirement, for comprehensive asset tracking.",
    },
    {
      chapter: "Chapter 16",
      title: "Depreciation and Periodic Processing",
      description:
        "Set up and process asset depreciation, ensuring adherence to financial reporting standards.",
    },
    {
      chapter: "Chapter 17",
      title: "Bank Master Data and House Banks",
      description:
        "Define and manage house banks and bank accounts, essential for efficient cash flow and transaction management.",
    },
    {
      chapter: "Chapter 18",
      title: "Electronic Bank Reconciliation",
      description:
        "Automate the bank reconciliation process to ensure accurate reflection of bank transactions in SAP.",
    },
    {
      chapter: "Chapter 19",
      title: "Cost Element Accounting",
      description:
        "Configure primary and secondary cost elements, vital for accurate cost tracking and integration with other processes.",
    },
    {
      chapter: "Chapter 20",
      title: "Cost Center and Profit Center Accounting",
      description:
        "Set up cost and profit centers, allowing for expense allocation and tracking profitability by business segments.",
    },
    {
      chapter: "Chapter 21",
      title: "Budgeting and Planning",
      description:
        "Learn to set up budgets, track expenditures, and perform variance analysis for better financial control.",
    },
    {
      chapter: "Chapter 22",
      title: "Configuring Profit Centers",
      description:
        "Set up profit centers to manage transfer pricing and analyze profitability on a more granular level.",
    },
    {
      chapter: "Chapter 23",
      title: "Segment Reporting and Analysis",
      description:
        "Generate financial reports by segments, gaining insights into performance by business unit or area.",
    },
    {
      chapter: "Chapter 24",
      title: "Real-Time Financial Reporting Tools",
      description:
        "Utilize SAP Fiori and SAP Analytics Cloud for real-time financial report generation and analysis.",
    },
    {
      chapter: "Chapter 25",
      title: "Custom Report Creation",
      description:
        "Learn to create customized financial reports for balance sheets, income statements, and cash flow, supporting strategic decision-making.",
    },
  ];

  const trainersData = [
    {
      image: mentor1,
      title: "Vijay Singh",
      description:
        "SAP SAC and Data Warehouse Expert (8+ years of experience).",
    },
    {
      image: mentor2,
      title: "Abhinav Jain",
      description:
        "CTO and Product Owner at Orane Consulting (12+ years of experience).",
    },
    {
      image: mentor1,
      title: "Vijay Singh",
      description:
        "SAP SAC and Data Warehouse Expert (8+ years of experience).",
    },
    {
      image: mentor2,
      title: "Abhinav Jain",
      description:
        "CTO and Product Owner at Orane Consulting (12+ years of experience).",
    },
  ];

  const mentorsData = [
    {
      mentorImage: mentor1,
      mentorName: "Rohit",
      mentorBio:
        "As an SAP FICO consultant with real-time experience, I provide online training with hands-on scenarios and documentation. In today's competitive market, it's important to choose the right institute or online class for your career advancement. Many promise a lot but fail to deliver on their commitments, leaving you unprepared for real-world scenarios and interviews.",
    },
    {
      mentorImage: mentor2,
      mentorName: "Manish Kumar",
      mentorBio:
        "As an SAP FICO consultant with real-time experience, I provide online training with hands-on scenarios and documentation. In today's competitive market, it's important to choose the right institute or online class for your career advancement. Many promise a lot but fail to deliver on their commitments, leaving you unprepared for real-world scenarios and interviews.",
    },
  ];

  return (
    <div className="">
      <CoursePageHeroSec CoursePageHeroSecData={CoursePageHeroSecData} />
      <CoursePageVideoSection vidUrl={vidUrl} />
      <CoursePageFeatuesSec featuresData={featuresData} />
      <CoursePageMentors mentorsData={mentorsData} />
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
