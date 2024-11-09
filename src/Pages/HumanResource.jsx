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

const HumanResource = () => {
  const CoursePageHeroSecData = {
    image: coursePage1,
    backgroundImage: coursePageSec1,
    title: "Empowering HR with SAP SuccessFactors",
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
      title: "Introduction to SAP SuccessFactors and HRM Basics",
      description:
        "Gain an understanding of SAP SuccessFactors, its role in modern HR management, and an overview of the core modules within the SuccessFactors suite.",
    },
    {
      chapter: "Chapter 2",
      title: "Employee Central Overview",
      description:
        "Learn the basics of Employee Central, including core HR processes, organizational management, and navigating the Employee Central interface.",
    },
    {
      chapter: "Chapter 3",
      title: "Employee Data and Organizational Structure",
      description:
        "Understand the setup of employee data, job structures, and reporting relationships within the organizational structure.",
    },
    {
      chapter: "Chapter 4",
      title: "Time and Attendance Management",
      description:
        "Explore time-off requests, absence management, and attendance tracking configurations within Employee Central.",
    },
    {
      chapter: "Chapter 5",
      title: "Payroll and Integration Essentials",
      description:
        "Review the basics of payroll integration with Employee Central and how to configure payroll data for seamless processing.",
    },
    {
      chapter: "Chapter 6",
      title: "Recruitment Management",
      description:
        "Dive into recruitment workflows, including job requisition creation, candidate selection, and applicant tracking.",
    },
    {
      chapter: "Chapter 7",
      title: "Onboarding and Offboarding Processes",
      description:
        "Master the onboarding and offboarding modules, setting up onboarding tasks, and managing new hires and exits efficiently.",
    },
    {
      chapter: "Chapter 8",
      title: "Goal Setting and Performance Management",
      description:
        "Learn to configure performance goals, set objectives, and track performance for a robust employee evaluation process.",
    },
    {
      chapter: "Chapter 9",
      title: "Continuous Performance Management",
      description:
        "Implement tools for ongoing performance management, including check-ins, feedback, and monitoring goal progress.",
    },
    {
      chapter: "Chapter 10",
      title: "Succession Planning and Career Development",
      description:
        "Understand how to plan for future leadership needs, create succession paths, and manage talent for career growth.",
    },
    {
      chapter: "Chapter 11",
      title: "Learning Management System (LMS)",
      description:
        "Configure and manage the Learning module, enabling training programs, certifications, and learning paths for employees.",
    },
    {
      chapter: "Chapter 12",
      title: "Compensation and Benefits Configuration",
      description:
        "Learn to configure compensation plans, including salary adjustments, bonus structures, and incentive management.",
    },
    {
      chapter: "Chapter 13",
      title: "Employee Engagement and Feedback Tools",
      description:
        "Set up and utilize surveys, pulse checks, and engagement tools to understand employee sentiment and improve workplace culture.",
    },
    {
      chapter: "Chapter 14",
      title: "Workforce Analytics and Planning",
      description:
        "Use data-driven insights and planning tools to forecast workforce needs, monitor turnover, and assess employee trends.",
    },
    {
      chapter: "Chapter 15",
      title: "Reporting and Dashboards in SuccessFactors",
      description:
        "Create custom HR reports and dashboards, providing real-time insights for management and HR decision-makers.",
    },
    {
      chapter: "Chapter 16",
      title: "SAP SuccessFactors Mobile Access",
      description:
        "Configure mobile access for SuccessFactors, enabling on-the-go HR functions for employees and managers.",
    },
    {
      chapter: "Chapter 17",
      title: "Compliance and Data Privacy",
      description:
        "Learn the essentials of data privacy and compliance within SuccessFactors, ensuring HR practices meet legal and ethical standards.",
    },
    {
      chapter: "Chapter 18",
      title: "Integration with Other SAP Modules",
      description:
        "Explore how SuccessFactors integrates with other SAP modules, including payroll, finance, and Employee Central.",
    },
    {
      chapter: "Chapter 19",
      title: "User Management and Security Roles",
      description:
        "Configure user access, manage permissions, and create security roles to ensure data integrity and confidentiality.",
    },
    {
      chapter: "Chapter 20",
      title: "Advanced Configuration and Customization",
      description:
        "Explore advanced settings and customization options to tailor SuccessFactors to your organization’s specific HR requirements.",
    },
    {
      chapter: "Chapter 21",
      title: "Continuous Improvement and Updates",
      description:
        "Understand SuccessFactors’ release cycles, staying updated with new features and leveraging them for HR process enhancements.",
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

export default HumanResource;
