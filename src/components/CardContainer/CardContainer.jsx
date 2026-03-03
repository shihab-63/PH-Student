import React from "react";
import Container from "../Container/Container";

const CardContainer = () => {
  return (
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-10">
        <div className="bg-gray-600 h-64 rounded-xl flex justify-center flex-col gap-2 items-center">
          <h1 className="text-3xl font-bold text-white">Pending</h1>
          <p className="text-2xl font-semibold text-white">0</p>
        </div>
        <div className="bg-purple-600 h-64 rounded-xl flex justify-center flex-col gap-2 items-center">
          <h1 className="text-3xl font-bold text-white">Submitted</h1>
          <p className="text-2xl font-semibold text-white">0</p>
        </div>
        <div className="bg-teal-500 h-64 rounded-xl flex justify-center flex-col gap-2 items-center">
          <h1 className="text-3xl font-bold text-white">Reviewed</h1>
          <p className="text-2xl font-semibold text-white">0</p>
        </div>
      </div>
    </Container>
  );
};

export default CardContainer;
