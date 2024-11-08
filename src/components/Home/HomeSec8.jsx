import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import noteIMG from "../../Image/noteIMG.png";
import mentorshipIMG from "../../Image/mentorshipIMG.png";
import curriculumIMG from "../../Image/curriculumIMG.png";
import scheduleIMG from "../../Image/scheduleIMG.png";
import performanceIMG from "../../Image/performanceIMG.png";
import { FaRegUserCircle } from "react-icons/fa";

const HomeSec8 = () => {
  return (
    <div className="secPad" style={{ backgroundColor: "black" }}>
      <div>
        <div>
          <h2
            style={{
              color: "white",
              marginBottom: 0,
              padding: "0 4rem",
              marginBottom: "3rem",
            }}
            className="text-center"
          >
            We guide you every step of the way, from learning to landing your
            dream job
          </h2>
        </div>
      </div>
      <VerticalTimeline>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "white", color: "black" }}
          contentArrowStyle={{ borderRight: "21px solid  white" }}
          date="2011 - present"
          iconStyle={{ background: "white", color: "black" }}
          icon={<FaRegUserCircle size={100} />}
        >
          <img
            className="mx-auto mb-3"
            src={noteIMG}
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <h3 className="text-center">Register For Webinar</h3>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "white", color: "black" }}
          contentArrowStyle={{ borderRight: "21px solid  white" }}
          date="2011 - present"
          iconStyle={{ background: "white", color: "black" }}
          icon={<FaRegUserCircle />}
        >
          <img
            className="mx-auto mb-3"
            src={mentorshipIMG}
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <h3 className="text-center">Choose the course that speaks to you</h3>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "white", color: "black" }}
          contentArrowStyle={{ borderRight: "21px solid  white" }}
          date="2011 - present"
          iconStyle={{ background: "white", color: "black" }}
          icon={<FaRegUserCircle />}
        >
          <img
            className="mx-auto mb-3"
            src={curriculumIMG}
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <h3 className="text-center">Attend Weekly Classes</h3>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "white", color: "black" }}
          contentArrowStyle={{ borderRight: "21px solid  white" }}
          date="2011 - present"
          iconStyle={{ background: "white", color: "black" }}
          icon={<FaRegUserCircle size={100} />}
        >
          <img
            className="mx-auto mb-3"
            src={scheduleIMG}
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <h3 className="text-center">Network with industry experts</h3>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "white", color: "black" }}
          contentArrowStyle={{ borderRight: "21px solid  white" }}
          date="2011 - present"
          iconStyle={{ background: "white", color: "black" }}
          icon={<FaRegUserCircle />}
        >
          <img
            className="mx-auto mb-3"
            src={performanceIMG}
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <h3 className="text-center">
            Gain the experience to take your career to the next level
          </h3>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  );
};

export default HomeSec8;
