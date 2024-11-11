import CoursePageHeroSec from "../components/CoursesPage/CoursePageHeroSec";
import coursePage1 from "../Image/coursePage1.png";
import coursePageSec1 from "../Image/coursePageSec1.png";
import { FaRegCreditCard, FaTruck, FaUsers } from "react-icons/fa";
import { SiSimpleanalytics } from "react-icons/si";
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

const Sales = () => {
  const CoursePageHeroSecData = {
    image: coursePage1,
    backgroundImage: coursePageSec1,
    title: "Sales Mastery with SAP SD & O2C Analytics ",
    list: [
      "Fresh Graduates & Sales Professionals",
      "4 Months Hybrid (Online + Offline)",
      "Top recruiters from TCS, Walmart, Infosys",
      "The batch starting date is 30 October 2024",
    ],
  };

  const featuresData = {
    title: "Empower Your Career with SAP SD & BRIM",
    section: [
      {
        title: "End-to-End Sales & Distribution",
        description:
          "Gain expertise in sales order management, pricing, and distribution processes, enhancing operational efficiency.",
        icon: <FaTruck className="p-1 text-white text-4xl" />,
      },
      {
        title: "Advanced Revenue Management",
        description:
          "Navigate complex billing and revenue processes with SAP BRIM, ensuring accuracy and compliance.",
        icon: <FaRegCreditCard className="p-1 text-white text-4xl" />,
      },
      {
        title: "Predictive O2C Analytics",
        description:
          "Utilize real-time Order-to-Cash analytics to make data-driven decisions, optimizing cash flow and customer satisfaction.",
        icon: <SiSimpleanalytics className="p-1 text-white text-4xl" />,
      },
      {
        title: "Integrated Customer Management",
        description:
          "Achieve seamless integration of sales, billing, and customer support, enhancing customer relationships.",
        icon: <FaUsers className="p-1 text-white text-4xl" />,
      },
      {
        title: "Comprehensive Configuration Skills",
        description:
          "Learn advanced configuration skills in SAP SD and BRIM, aligning processes to support dynamic sales models.",
        icon: <RiToolsFill className="p-1 text-white text-4xl" />,
      },
      {
        title: "Career Growth through Certification",
        description:
          "Advance your career with SAP SD and BRIM certifications, positioning you as a competitive candidate in sales and revenue management.",
        icon: <FaBookBookmark className="p-1 text-white text-4xl" />,
      },
    ],
  };

  const showCertificationData = {
    description:
      "SAP SD & BRIM certifications validate your expertise and enhance your career opportunities. Certifications include:",
    certifications: [
      "C_TSCM62_67 - SAP Certified Application Associate - Sales and Distribution, ERP",
      "C_BRIM_2021 - SAP Certified Application Associate - SAP Billing and Revenue Innovation Management",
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

export default Sales;
