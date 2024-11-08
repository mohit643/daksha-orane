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
    <div className="secPad" style={{ backgroundColor: "black", padding: 10 }}>
      <div>
        <div>
          <h1
            style={{ color: "white", marginBottom: 0 }}
            className="text-center"
          >
            We guide you every step of the way, from
          </h1>
        </div>
        <div>
          <h1 style={{ color: "white", marginTop: 1 }} className="text-center">
            learning to landing your dream job
          </h1>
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
          {/* <h3 className="vertical-timeline-element-title">Creative Director</h3> */}
          <img
            src={noteIMG} // Replace with your image path or URL
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          {/* <h4 className="vertical-timeline-element-subtitle">Miami, FL</h4> */}
          <p>
            Creative Direction, User Experience, Visual Design, Project
            Management, Team Leading
          </p>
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
            src={mentorshipIMG} // Replace with your image path or URL
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <p>
            Creative Direction, User Experience, Visual Design, Project
            Management, Team Leading
          </p>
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
            src={curriculumIMG} // Replace with your image path or URL
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <p>
            Creative Direction, User Experience, Visual Design, Project
            Management, Team Leading
          </p>
        </VerticalTimelineElement>
        {/* Add more timeline elements here */}
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "white", color: "black" }}
          contentArrowStyle={{ borderRight: "21px solid  white" }}
          date="2011 - present"
          iconStyle={{ background: "white", color: "black" }}
          icon={<FaRegUserCircle size={100} />}
        >
          {/* <h3 className="vertical-timeline-element-title">Creative Director</h3> */}
          <img
            src={scheduleIMG} // Replace with your image path or URL
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          {/* <h4 className="vertical-timeline-element-subtitle">Miami, FL</h4> */}
          <p>
            Creative Direction, User Experience, Visual Design, Project
            Management, Team Leading
          </p>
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
            src={performanceIMG} // Replace with your image path or URL
            alt="Creative Director"
            style={{ width: "10%", borderRadius: "8px" }}
          />
          <p>
            Creative Direction, User Experience, Visual Design, Project
            Management, Team Leading
          </p>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  );
};

export default HomeSec8;
