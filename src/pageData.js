import { FaBriefcase, FaCalendarAlt } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import { GiTeacher } from "react-icons/gi";

import mentor1 from "./Image/mentor1.png";
import mentor2 from "./Image/mentor2.png";
import mentor3 from "./Image/mentor3.png";

import homeSec12_1 from "./Image/homeSec12_1.png";
import homeSec12_2 from "./Image/homeSec12_2.png";
import homeSec12_3 from "./Image/homeSec12_3.png";
import homeSec12_4 from "./Image/homeSec12_4.png";

import course1 from "./Image/fico.png";
import course2 from "./Image/hr.png";
import course3 from "./Image/mm.png";
import course4 from "./Image/sales.png";

import student1 from "./Image/testimonials/Pratiksha.jpg";
import student2 from "./Image/testimonials/Jasmine_Kaur.png";
import student3 from "./Image/testimonials/Vibhor Grover.jpg";
import { HiOutlineBriefcase, HiOutlineUserGroup } from "react-icons/hi";
import { PiGraduationCapDuotone } from "react-icons/pi";

export const homeSec3Data = [
  {
    heading: "Hands-On SAP Training",
    points: [
      "Learn SAP FICO, MM, SD, and SuccessFactors through a blend of real-world projects, interactive learning, and mentorship.",
      "Flexible online sessions during evenings or mornings on weekdays and full-day training on weekends.",
      "Participate in a 3-day physical cohort to gain deeper insights from industry experts.",
    ],
    icon: <GiTeacher />,
  },
  {
    heading: "Internships & Mentorship",
    points: [
      "Learn SAP FICO, MM, SD, and SuccessFactors through a blend of real-world projects, interactive learning, and mentorship.",
      "A personal mentor from the SAP industry to guide you through learning and career development.",
      "Internship hours: 9 AM to 5 PM to fit your busy schedule.",
    ],
    icon: <FaBriefcase />,
  },
  {
    heading: "Flexible Schedule Designed for You",
    points: [
      "Weekday Practice Sessions: Choose from morning (7 AM - 10 AM) or evening (6 PM - 9 PM) sessions to suit your schedule.",
      "Weekend Full-Day Sessions: Intensive learning on Saturdays and Sundays to ensure you master SAP skills.",
      "Physical Cohort: Join our 3-day in-person cohort with industry experts to accelerate your learning.",
    ],
    icon: <FaCalendarAlt />,
  },
  {
    heading: "Scholarships and Financial Aid",
    points: [
      "Apply for Scholarships of up to ₹50,000 based on your performance.",
      "Bank Loan Assistance available to help you finance the program. We make education affordable!",
    ],
    icon: <FaGraduationCap />,
  },
];

export const homeSec5Data = [
  {
    icon: <PiGraduationCapDuotone className="  text-3xl mx-auto " />,
    title: "Fresh Graduates",
    text: "Looking to enter the high-growth SAP industry with in-demand skills.",
  },
  {
    icon: <HiOutlineBriefcase className="  text-3xl mx-auto " />,
    title: "Working Professionals",
    text: "Wanting to upskill and transition into SAP roles.",
  },

  {
    icon: <HiOutlineUserGroup className=" text-3xl mx-auto " />,
    title: "Tech Enthusiasts",
    text: "Eager to specialize in enterprise resource planning and human capital management solutions.",
  },
];

export const homeSec9Data = [
  {
    feature: "Hands-On Learning",
    daksh: "Real projects & SAP scenarios",
    other: "Mostly theoretical",
  },
  {
    feature: "Relevant Curriculum",
    daksh: "Expert-led, regularly updated",
    other: "Outdated, less aligned",
  },
  {
    feature: "Job Assistance",
    daksh: "Pre-placement support, 90% placement",
    other: "No direct support",
  },
  {
    feature: "Mentorship",
    daksh: "1-on-1 with SAP-certified pros",
    other: "General group sessions",
  },
  {
    feature: "Webinars & Community",
    daksh: "Weekly webinars, active alumni",
    other: "No ongoing support",
  },
  {
    feature: "SAP Sandbox Access",
    daksh: "Real SAP environment practice",
    other: "Limited or none",
  },
  {
    feature: "Live Sessions",
    daksh: "Small, interactive classes",
    other: "Large, recorded sessions",
  },
  {
    feature: "Success Rate",
    daksh: "90% placed in 6 months",
    other: "Lower or unreported",
  },
  {
    feature: "Certification",
    daksh: "Industry-recognized",
    other: "Often unrecognized",
  },
];

export const homeSec10Data = [
  {
    image: mentor1,
    name: "Vijay Singh",
    designation: "SAP SAC and Data Warehouse Expert (8+ years of experience).",
  },
  {
    image: mentor2,
    name: "Abhinav Jain",
    designation:
      "CTO and Product Owner at Orane Consulting (12+ years of experience).",
  },
  {
    image: mentor3,
    name: "Rohit Agarwal",
    designation: "Senior SAP FICO Consultant (10+ years of experience).",
  },
  {
    image: mentor1,
    name: "Shobhanand Singh",
    designation: "SAP Basis & Technology Architect (17+ years of experience).",
  },
];

export const homeSec11Data = [
  {
    image: student1,
    name: "Pratiksha",
    designation: "SAP Consultant",
    testimonial:
      "Joining Daksha’s SAP course in Noida was the best decision for my career growth. I found the perfect opportunity to upskill and secured my new job within 3 months of completing the course.",
  },
  {
    image: student3,
    name: "Vibhor Grover",
    designation: "Student",
    testimonial:
      "I got exactly what I was looking for. The excellent mentorship and real-world case studies in the SuccessFactors program gave me a head start in my career. Now, I feel well-trained and confident in navigating my career successfully. Daksha has been a great companion in my SAP learning journey.",
  },
  {
    image: student2,
    name: "Jasmine Kaur",
    designation: "SuccessFactors Consultant",
    testimonial:
      "The SAP FICO training program was a game-changer for me. The comprehensive course structure provided me with hands-on experience in real-world scenarios. Thanks to the mentors at Daksha, I am confident in starting my career.",
  },
];

export const HomeSec12Data = [
  {
    bgImage: homeSec12_1,
    heading: "Personal Mentorship",
    description: "Receive Expert Guidance on Your Career Path",
  },
  {
    bgImage: homeSec12_2,
    heading: "Industry Networking",
    description: "Connect with Industry Leaders for a Bright Future",
  },
  {
    bgImage: homeSec12_3,
    heading: "Real SAP Projects",
    description: "Learn by Working on Real-Life SAP Projects",
  },
  {
    bgImage: homeSec12_4,
    heading: "Flexible Training Schedule",
    description: "Personalize Your Learning with a Flexible Schedule",
  },
];

export const HomeSec13DataFaq = [
  {
    question: "What are the key features of your SAP training programs?",
  },
  {
    question:
      "What are the eligibility criteria for enrolling in your SAP courses in Noida?",
  },
  {
    question:
      "What learning methods do you use for your SAP training in Noida?",
  },
  {
    question: "Why should I join your SAP course in Noida?",
  },
  {
    question: "Do you facilitate internships and real-world projects?",
  },
  {
    question: "Is there a placement assistance?",
  },
  {
    question: "Do you offer online courses?",
  },
  {
    question:
      "What kind of support will I receive during and after the course?",
  },
];

export const ourCoursesData = [
  {
    image: course1,
    title: "Financial Mastery with SAP FICO",
    description:
      "Master financial processes with SAP FICO, covering accounting, reporting, and automation. Gain hands-on experience to handle tasks like month-end closing and profitability analysis.",
    link: "/fico",
    duration: "4 Months",
    mode: "Hybrid (Online + Offline)",
  },
  {
    image: course2,
    title: "Empowering HR with SAP SuccessFactors",
    description:
      "Learn to manage talent and HR processes using SuccessFactors. Engage with live case studies to enhance your skills in recruitment, performance management, and strategic HR operations.",
    link: "/humanResource",
    duration: "4 Months",
    mode: "Hybrid (Online + Offline)",
  },
  {
    image: course3,
    title: "Supply Chain Revolution with SAP MM & Ariba",
    description:
      "Streamline procurement and vendor management using SAP MM and Ariba. Tackle real-world supply chain challenges with training on sourcing, contract management, and inventory control.",
    link: "/procurement",
    duration: "4 Months",
    mode: "Hybrid (Online + Offline)",
  },
  {
    image: course4,
    title: "Sales Mastery with SAP SD & O2C Analytics",
    description:
      "Optimize sales processes with SAP SD and O2C Analytics. Focus on order-to-cash cycles, customer billing, and subscription-based billing, ensuring smooth sales operations and revenue management.",
    link: "/sales",
    duration: "4 Months",
    mode: "Hybrid (Online + Offline)",
  },
];
