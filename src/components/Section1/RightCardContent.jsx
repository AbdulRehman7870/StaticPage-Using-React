import React from "react";
import { ArrowRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <div>
      <div className="absolute flex flex-col justify-between top-0 left-0 h-full w-full p-8  ">
        <h2 className="bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center">
          {props.id+1}
        </h2>
        <div>
          <p className="text-shadow-2xs text-white text-lg leading-relaxed mb-15">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eum
            perferendis sint dolores vitae quaerat nulla?
          </p>
          <div className=" flex justify-between items-center gap-4">
            <button style={{backgroundColor:props.color}}  className=" text-white rounded-full p-2 font-semibold px-8 text-lg py-3 ">
              {props.tag}
            </button>
            <button  className=" text-white rounded-full p-2 font-semibold px-4 text-lg py-3 ">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
