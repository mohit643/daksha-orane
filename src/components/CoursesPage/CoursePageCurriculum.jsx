import * as React from "react";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from "@mui/lab/TimelineOppositeContent";

export default function CoursePageCurriculum({ chapters }) {
  return (
    <div style={{ backgroundColor: "black" }}>
      <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
        <h1 style={{ color: "white" }}>Course Curriculum</h1>
      </div>
      <Timeline
        sx={{
          width: "100%",
          [`& .${timelineOppositeContentClasses.root}`]: {
            flex: 0.2,
          },
        }}
      >
        {chapters.map((chapter, index) => (
          <TimelineItem key={index} className="Container">
            <TimelineOppositeContent color="white" className="ChapterCSS">
              {chapter.chapter}
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot style={{ margin: 0, width: 20, borderWidth: 10 }} />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Card
                variant="outlined"
                className="cardWidh"
                sx={{
                  borderWidth: 2,
                  borderRadius: 2,
                  boxShadow: "0px 0px 8px rgba(0, 0, 0, 0.2)",
                }}
              >
                <CardContent>
                  <Typography variant="h6" component="div">
                    {chapter.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {chapter.description}
                  </Typography>
                </CardContent>
              </Card>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
