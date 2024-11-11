import CoursePageHeroSec from "../components/CoursesPage/CoursePageHeroSec";
import coursePage1 from "../Image/coursePage1.png";
import coursePageSec1 from "../Image/coursePageSec1.png";
import { FaGlobe, FaShippingFast } from "react-icons/fa";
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
import CoursePageMentors from "../components/CoursesPage/CoursePageMentors";
import CoursePageVideoSection from "../components/CoursesPage/CoursePageVideoSection";
import vidUrl from "../Image/video.mp4";

const Procurement = () => {
  const CoursePageHeroSecData = {
    image: coursePage1,
    backgroundImage: coursePageSec1,
    title: "Supply Chain Revolution with SAP MM & Ariba",
    list: [
      "Fresh Graduates & Supply Chain Professionals",
      "4 Months Hybrid (Online + Offline)",
      "Top recruiters from TCS, Walmart, Infosys",
      "The batch starting date is 30 October 2024",
    ],
  };

  const featuresData = {
    title: "Empower Your Career with SAP MM & Ariba",
    section: [
      {
        title: "Strategic Supply Chain Management",
        description:
          "Master supply chain optimization and procurement processes with SAP MM & Ariba, impacting organizational efficiency and cost savings.",
        icon: <FaShippingFast className="p-1 text-white text-4xl" />,
      },
      {
        title: "Global Compliance in Procurement",
        description:
          "Navigate international procurement and supplier regulations, ensuring compliance and enhancing global sourcing credibility.",
        icon: <FaGlobe className="p-1 text-white text-4xl" />,
      },
      {
        title: "Data-Driven Sourcing and Spend Analysis",
        description:
          "Unlock insights into sourcing and spend analytics, driving data-informed decisions that optimize supplier relationships.",
        icon: <SiSimpleanalytics className="p-1 text-white text-4xl" />,
      },
      {
        title: "Integrated Supply Chain Processes",
        description:
          "Achieve end-to-end supply chain integration, fostering collaboration between procurement, inventory, and finance.",
        icon: <VscServerProcess className="p-1 text-white text-4xl" />,
      },
      {
        title: "Advanced Configuration Skills",
        description:
          "Develop configuration expertise in SAP MM and Ariba, aligning the system to meet your organization’s specific supply chain requirements.",
        icon: <RiToolsFill className="p-1 text-white text-4xl" />,
      },
      {
        title: "Career Advancement through Certification",
        description:
          "Boost your career opportunities with certifications in SAP MM & Ariba, opening doors to roles in procurement and supply chain management.",
        icon: <FaBookBookmark className="p-1 text-white text-4xl" />,
      },
    ],
  };

  const showCertificationData = {
    description:
      "SAP certification in MM & Ariba validates your expertise and enhances your career prospects. Choose from certifications like:",
    certifications: [
      "C_TSCM52_67 - SAP Certified Application Associate - Procurement with SAP ERP",
      "C_ARSUM_2302 - SAP Certified Application Associate - SAP Ariba Supplier Management",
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

export default Procurement;
