import React from "react";
import RightContent from "./RightContent";
import LeftContent from "./LeftContent";

const Page1Content = (props) => {
  return (
    <div className="py-9 px-18 h-[90vh] flex justify-between gap-5 ">
      <LeftContent />
      <RightContent users={props.users}  />
    </div>
  );
};

export default Page1Content;
