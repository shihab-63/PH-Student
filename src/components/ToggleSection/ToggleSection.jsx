import React from "react";
import Container from "../Container/Container";

const ToggleSection = () => {
  return (
    <Container>
      <div className="text-right mb-10">
        <button className="bg-[#F3E8FF] rounded-l-lg py-2 px-4 hover:text-white hover:bg-[#AD46FF] text-purple-500 font-semibold text-xl">
          All
        </button>
        <button className="bg-[#F3E8FF] py-2 px-4 hover:text-white hover:bg-[#AD46FF] text-purple-500 font-semibold text-xl">
          Pending
        </button>
        <button className="bg-[#F3E8FF] py-2 px-4 hover:text-white hover:bg-[#AD46FF] text-purple-500 font-semibold text-xl">
          Submitted
        </button>
        <button className="bg-[#F3E8FF] rounded-r-lg py-2 px-4 hover:text-white hover:bg-[#AD46FF] text-purple-500 font-semibold text-xl">
          Reviewed
        </button>
      </div>
    </Container>
  );
};

export default ToggleSection;
