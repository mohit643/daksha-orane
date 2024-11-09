import React from "react";
import HomeSec1 from "../components/Home/HomeSec1";
import HomeSec2 from "../components/Home/HomeSec2";
import HomeSec3 from "../components/Home/HomeSec3";
import HomeSec4 from "../components/Home/HomeSec4";
import HomeSec5 from "../components/Home/HomeSec5";
// import HomeSec6 from "../components/Home/HomeSec6";
import HomeSec7 from "../components/Home/HomeSec7";
import HomeSec9 from "../components/Home/HomeSec9";
import HomeSec10 from "../components/Home/HomeSec10";
import HomeSec11 from "../components/Home/HomeSec11";
import HomeSec12 from "../components/Home/HomeSec12";
// import HomeSec13 from "../components/Home/HomeSec13";
import HomeSec8 from "../components/Home/HomeSec8";
import ClientsLogos from "../components/ClientsLogos";
import FAQ from "../components/FAQ";

const Home = () => {
  return (
    <div className="">
      {/* How to Break Into SAP! */}
      <HomeSec1 />
      <HomeSec2 />

      {/* Daksha is your gateway to a thriving career in SAP. */}
      <HomeSec3 />

      {/* What You Get */}
      <HomeSec4 />

      {/* Who Should Apply? */}
      <HomeSec5 />

      {/* Upskill you Career & Work with brands like​ */}
      {/* <HomeSec6 /> */}
      <ClientsLogos />

      {/* Our Courses */}
      <HomeSec7 />

      {/* We guide you every step of the way, from */}
      <HomeSec8 />

      {/* Why Choose Daksha for Your SAP Training? */}
      <HomeSec9 />

      {/* Meet Our Mentors */}
      <HomeSec10 />

      {/* Our Students’ Testimonials */}
      <HomeSec11 />

      {/* Upskill with the Right Learning */}
      <HomeSec12 />

      {/* FAQ */}
      {/* <HomeSec13 /> */}
      <FAQ />
    </div>
  );
};

export default Home;
