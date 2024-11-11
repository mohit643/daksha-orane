import React from "react";

const CoursePageMeetTrainers = ({ trainersData }) => {
  return (
    <div className="CoursePageMeetTrainers secPad">
      <h2 className=" text-center mb-10  ">Meet Your Trainer</h2>
      <div className="flex flex-col gap-10 md:flex-row justify-between">
        {trainersData.map((trainer, index) => {
          return (
            <div key={index} className="flex flex-col items-center">
              <div className="  border-2  border-blue-500 rounded-full p-3">
                <img
                  src={trainer.image}
                  alt={trainer.title}
                  className=" aspect-square w-full object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-bold my-2">{trainer.title}</h3>
              <p className="text-center ">{trainer.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CoursePageMeetTrainers;
