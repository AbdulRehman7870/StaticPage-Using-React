import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  return (
    <div id="right" className="h-full  flex overflow-x-auto rounded-4xl flex-nowrap gap-10 bg-yellow-200 w-3/4 p-6 ">
      {props.users.map(function (elem, idx) {
        return <RightCard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.Tag} />;
      })}
    </div>
  );
};

export default RightContent;
