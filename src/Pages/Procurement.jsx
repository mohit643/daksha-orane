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

const Procurement = () => {
  const CoursePageHeroSecData = {
    image: coursePage1,
    backgroundImage: coursePageSec1,
    title: "Supply Chain Revolution with SAP MM & Ariba",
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
      title: "Introduction to SAP MM & Ariba",
      description:
        "Gain an overview of SAP MM (Materials Management) and SAP Ariba, their importance in supply chain management, and key functionalities.",
    },
    {
      chapter: "Chapter 2",
      title: "Organizational Structure in SAP MM",
      description:
        "Understand the basics of configuring company structure in SAP MM, including purchasing organizations, plants, and storage locations.",
    },
    {
      chapter: "Chapter 3",
      title: "Master Data Management",
      description:
        "Learn to set up and manage master data in MM, including material master, vendor master, and purchasing info records.",
    },
    {
      chapter: "Chapter 4",
      title: "Procurement Process Overview",
      description:
        "Explore the end-to-end procurement process, from requisition to purchase order, with a focus on different procurement types.",
    },
    {
      chapter: "Chapter 5",
      title: "Purchase Requisition and Purchase Order",
      description:
        "Master the creation, approval, and processing of purchase requisitions and orders in SAP MM.",
    },
    {
      chapter: "Chapter 6",
      title: "External and Internal Procurement",
      description:
        "Understand the differences between external and internal procurement processes and configure each in SAP MM.",
    },
    {
      chapter: "Chapter 7",
      title: "Inventory Management",
      description:
        "Learn the fundamentals of inventory management, including stock types, goods movement, and inventory count processes.",
    },
    {
      chapter: "Chapter 8",
      title: "Goods Receipt and Goods Issue",
      description:
        "Delve into goods receipt, goods issue, and stock transfer processes, understanding how they affect inventory.",
    },
    {
      chapter: "Chapter 9",
      title: "Invoice Verification and Payment",
      description:
        "Configure invoice verification, matching purchase orders and goods receipts, and manage payment processing.",
    },
    {
      chapter: "Chapter 10",
      title: "Material Valuation and Pricing",
      description:
        "Understand material valuation and how to configure pricing procedures for accurate cost management.",
    },
    {
      chapter: "Chapter 11",
      title: "Inventory Replenishment and MRP",
      description:
        "Learn the basics of Material Requirements Planning (MRP) and how to configure SAP for automated inventory replenishment.",
    },
    {
      chapter: "Chapter 12",
      title: "Supplier Relationship Management in Ariba",
      description:
        "Explore supplier management, including vendor evaluation, qualification, and performance tracking in Ariba.",
    },
    {
      chapter: "Chapter 13",
      title: "Sourcing and Contracting in Ariba",
      description:
        "Understand the sourcing process, create sourcing events, and manage contracts with suppliers in SAP Ariba.",
    },
    {
      chapter: "Chapter 14",
      title: "Procurement Cycle with SAP Ariba",
      description:
        "Delve into Ariba’s procurement cycle, covering purchase orders, supplier collaboration, and purchase order approvals.",
    },
    {
      chapter: "Chapter 15",
      title: "Supplier Collaboration",
      description:
        "Learn how to use Ariba to enhance supplier collaboration, with tools for communication, contract compliance, and performance metrics.",
    },
    {
      chapter: "Chapter 16",
      title: "Spend Analysis and Reporting",
      description:
        "Utilize spend analysis tools to assess purchasing trends, optimize sourcing decisions, and generate actionable reports.",
    },
    {
      chapter: "Chapter 17",
      title: "Guided Buying and Compliance",
      description:
        "Understand Ariba’s guided buying feature, helping employees purchase goods while staying compliant with company policies.",
    },
    {
      chapter: "Chapter 18",
      title: "Catalog Management",
      description:
        "Configure and manage product catalogs in Ariba, enabling users to browse and select items efficiently.",
    },
    {
      chapter: "Chapter 19",
      title: "Risk and Compliance Management",
      description:
        "Learn how to manage supplier risk and compliance, ensuring suppliers meet regulatory and corporate standards.",
    },
    {
      chapter: "Chapter 20",
      title: "Integration with Other SAP Modules",
      description:
        "Explore how SAP MM and Ariba integrate with other SAP modules like SAP FICO and SAP SD for streamlined processes.",
    },
    {
      chapter: "Chapter 21",
      title: "Reporting and Analytics in SAP MM & Ariba",
      description:
        "Generate and analyze supply chain reports, giving insights into procurement performance and supplier metrics.",
    },
    {
      chapter: "Chapter 22",
      title: "Customization and Workflow Configuration",
      description:
        "Understand advanced customization and workflow configuration to tailor SAP MM and Ariba processes to organizational needs.",
    },
    {
      chapter: "Chapter 23",
      title: "Troubleshooting and Support",
      description:
        "Learn common troubleshooting techniques and support best practices for SAP MM and Ariba.",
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

export default Procurement;
