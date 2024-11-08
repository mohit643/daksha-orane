import React from "react";

const CoursePageMeetTrainers = ({ trainersData }) => {
  return (
    <div className="CoursePageMeetTrainers secPad">
      <h1 className=" text-center mb-10">Meet Your Trainer</h1>
      <div className="flex flex-col gap-10 md:flex-row justify-between">
        {trainersData.map((trainer, index) => {
          return (
            <div key={index} className="flex flex-col items-center">
              <div className=" bg-blue-500 rounded-full p-5">
                <img
                  src={trainer.image}
                  alt={trainer.title}
                  className="w-48 h-48 object-cover rounded-full"
                />
              </div>
              <h2 className="text-xl font-bold my-2">{trainer.title}</h2>
              <p className="text-center span">{trainer.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CoursePageMeetTrainers;
