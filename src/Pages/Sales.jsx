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

const Sales = () => {
  const CoursePageHeroSecData = {
    image: coursePage1,
    backgroundImage: coursePageSec1,
    title: "Sales Mastery with SAP SD & O2C Analytics",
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
      title:
        "Introduction to SAP SD and BRIM (Billing and Revenue Innovation Management)",
      description:
        "Gain a foundational understanding of the SAP SD (Sales & Distribution) and BRIM modules, focusing on Order-to-Cash (O2C) processes and revenue management.",
    },
    {
      chapter: "Chapter 2",
      title: "Organizational Structure in SAP SD",
      description:
        "Learn the basics of setting up organizational units, including sales organizations, distribution channels, and divisions.",
    },
    {
      chapter: "Chapter 3",
      title: "Master Data in SAP SD",
      description:
        "Set up and configure customer and material master data, pricing conditions, and related master records.",
    },
    {
      chapter: "Chapter 4",
      title: "Sales Order Management",
      description:
        "Understand the entire sales order cycle, from order creation to delivery, and explore different types of sales orders.",
    },
    {
      chapter: "Chapter 5",
      title: "Pricing and Conditions",
      description:
        "Learn to configure pricing procedures, discounts, surcharges, and how to apply condition techniques for flexible pricing.",
    },
    {
      chapter: "Chapter 6",
      title: "Delivery and Shipment Processing",
      description:
        "Explore the delivery process, transportation planning, and shipping configurations in SAP SD.",
    },
    {
      chapter: "Chapter 7",
      title: "Billing and Invoicing in SAP SD",
      description:
        "Master the billing process, creating and managing invoices, and understand different billing types.",
    },
    {
      chapter: "Chapter 8",
      title: "Customer Payment Processing",
      description:
        "Delve into customer payment processing, accounts receivable integration, and dunning for overdue payments.",
    },
    {
      chapter: "Chapter 9",
      title: "BRIM Overview and Architecture",
      description:
        "Learn the structure and key components of SAP BRIM, including Subscription Order Management, Convergent Charging, Convergent Invoicing, and Revenue Accounting.",
    },
    {
      chapter: "Chapter 10",
      title: "Subscription and Contract Management in BRIM",
      description:
        "Understand the management of subscriptions, recurring billing, and contracts for subscription-based business models.",
    },
    {
      chapter: "Chapter 11",
      title: "Convergent Charging (CC)",
      description:
        "Learn how to configure SAP BRIM’s Convergent Charging for pricing, rating, and charging scenarios.",
    },
    {
      chapter: "Chapter 12",
      title: "Convergent Invoicing (CI)",
      description:
        "Master convergent invoicing processes, handling multiple billing streams, and creating consolidated invoices.",
    },
    {
      chapter: "Chapter 13",
      title: "Revenue Recognition and Compliance",
      description:
        "Explore revenue recognition in BRIM, ensuring compliance with standards like IFRS and GAAP.",
    },
    {
      chapter: "Chapter 14",
      title: "Order-to-Cash (O2C) Process Overview",
      description:
        "Understand the complete O2C process flow in SAP SD and BRIM, covering all steps from sales order initiation to revenue recognition.",
    },
    {
      chapter: "Chapter 15",
      title: "O2C Process Automation",
      description:
        "Learn to automate the O2C process using SAP tools and understand the impact of automation on order management and cash flow.",
    },
    {
      chapter: "Chapter 16",
      title: "Customer Relationship Management (CRM) Integration",
      description:
        "Understand the integration of SAP SD with CRM functionalities, including customer service, loyalty programs, and sales support.",
    },
    {
      chapter: "Chapter 17",
      title: "Analytics and Reporting in SAP SD & BRIM",
      description:
        "Explore reporting tools and analytics to gain insights into sales performance, revenue trends, and customer behavior.",
    },
    {
      chapter: "Chapter 18",
      title: "Advanced O2C Analytics",
      description:
        "Utilize advanced analytics for O2C, including predictive insights, KPI monitoring, and data-driven decision-making.",
    },
    {
      chapter: "Chapter 19",
      title: "Credit Management and Risk Assessment",
      description:
        "Learn to configure and manage credit limits, risk assessment, and credit exposure in SAP SD.",
    },
    {
      chapter: "Chapter 20",
      title: "Returns and Refunds Processing",
      description:
        "Master the handling of returns, refunds, and adjustments, ensuring customer satisfaction and process efficiency.",
    },
    {
      chapter: "Chapter 21",
      title: "Integration with Other SAP Modules",
      description:
        "Understand the integration of SAP SD and BRIM with other SAP modules like SAP FICO and SAP MM, supporting seamless processes.",
    },
    {
      chapter: "Chapter 22",
      title: "Customization and Workflow Configuration",
      description:
        "Explore advanced customization, including setting up workflows for approvals, notifications, and special processing.",
    },
    {
      chapter: "Chapter 23",
      title: "Mobile Access and Customer Self-Service",
      description:
        "Learn about SAP’s mobile access and self-service options, allowing customers to manage orders and invoices online.",
    },
    {
      chapter: "Chapter 24",
      title: "Security and Compliance in O2C",
      description:
        "Understand security measures and compliance requirements in the O2C cycle, ensuring data protection and regulatory adherence.",
    },
    {
      chapter: "Chapter 25",
      title: "Continuous Improvement and Release Management",
      description:
        "Stay updated on new SAP SD and BRIM features, implementing continuous improvement strategies to enhance the O2C process.",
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

export default Sales;
