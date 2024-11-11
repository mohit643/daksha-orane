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
import CoursePageMentors from "../components/CoursesPage/CoursePageMentors";
import CoursePageVideoSection from "../components/CoursesPage/CoursePageVideoSection";
import vidUrl from "../Image/video.mp4";

const HumanResource = () => {
  const CoursePageHeroSecData = {
    image: coursePage1,
    backgroundImage: coursePageSec1,
    title: "Empowering HR with SAP SuccessFactors",
    list: [
      "Fresh Graduates & HR Professionals",
      "4 Months Hybrid (Online + Offline)",
      "Top recruiters from TCS, Walmart, Infosys",
      "The batch starting date is 30 October 2024",
    ],
  };

  const featuresData = {
    title: "Empower Your Career with SAP SuccessFactors",
    section: [
      {
        title: "Strategic HR Management",
        description:
          "Master strategic HR processes and enhance your organizational impact with SAP SuccessFactors, transforming the employee experience.",
        icon: <GiTakeMyMoney className="p-1 text-white text-4xl" />,
      },
      {
        title: "Global HR Compliance",
        description:
          "Navigate complex HR regulations across different regions, ensuring compliance and boosting organizational integrity.",
        icon: <FaGlobe className="p-1 text-white text-4xl" />,
      },
      {
        title: "Advanced Workforce Analytics",
        description:
          "Unlock real-time insights into workforce data, driving data-driven decision-making and strategic workforce planning.",
        icon: <SiSimpleanalytics className="p-1 text-white text-4xl" />,
      },
      {
        title: "Integrated HR Processes",
        description:
          "Seamlessly integrate core HR functions, fostering collaboration across departments and driving HR efficiencies.",
        icon: <VscServerProcess className="p-1 text-white text-4xl" />,
      },
      {
        title: "Comprehensive Configuration Skills",
        description:
          "Gain expertise in configuring SAP SuccessFactors, tailoring the system to meet your organization’s unique HR needs.",
        icon: <RiToolsFill className="p-1 text-white text-4xl" />,
      },
      {
        title: "Career Growth through Certification",
        description:
          "Enhance your career opportunities with SAP SuccessFactors certification, positioning yourself as a qualified HR professional in the global job market.",
        icon: <FaBookBookmark className="p-1 text-white text-4xl" />,
      },
    ],
  };

  const showCertificationData = {
    description:
      "SAP SuccessFactors Certifications can validate your HR skills globally, helping you stand out in a competitive job market. Available certifications include:",
    certifications: [
      "C THR81 - SAP Certified Application Associate - SAP SuccessFactors Employee Central",
      "C_THR89 - SAP Certified Application Associate - SAP SuccessFactors Workforce Analytics & Planning",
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

export default HumanResource;
