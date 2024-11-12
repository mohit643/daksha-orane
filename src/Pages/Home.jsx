import React, { Suspense } from "react";
import HomeSec1 from "../components/Home/HomeSec1";
import HomeSec2 from "../components/Home/HomeSec2";
import ClientsLogos from "../components/ClientsLogos";
import FAQ from "../components/FAQ";
import KeyFeatures from "../components/Home/KeyFeatures";

// Lazy load sections that appear later on the page
const HomeSec3 = React.lazy(() => import("../components/Home/HomeSec3"));
const HomeSec4 = React.lazy(() => import("../components/Home/HomeSec4"));
const HomeSec5 = React.lazy(() => import("../components/Home/HomeSec5"));
const HomeSec7 = React.lazy(() => import("../components/Home/HomeSec7"));
const HomeSec8 = React.lazy(() => import("../components/Home/HomeSec8"));
const HomeSec9 = React.lazy(() => import("../components/Home/HomeSec9"));
const HomeSec10 = React.lazy(() => import("../components/Home/HomeSec10"));
const HomeSec11 = React.lazy(() => import("../components/Home/HomeSec11"));
const HomeSec12 = React.lazy(() => import("../components/Home/HomeSec12"));

const Home = () => {
  return (
    <div>
      {/* How to Break Into SAP! */}
      <HomeSec1 />
      <HomeSec2 />
      <KeyFeatures />
      <Suspense fallback={<div>Loading...</div>}>
        {/* Daksha is your gateway to a thriving career in SAP. */}
        <HomeSec3 />

        {/* What You Get */}
        <HomeSec4 />

        {/* Who Should Apply? */}
        <HomeSec5 />

        {/* Upskill your Career & Work with brands like */}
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
        <FAQ />
      </Suspense>
    </div>
  );
};

export default Home;
