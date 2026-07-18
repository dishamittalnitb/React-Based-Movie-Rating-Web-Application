import React from "react";

function Pagination({ page_no, handlePrev, handleNext}) {
  return (
    <div className="text-3xl md:text-4xl font-mono font-semibold text-white text-center p-4 mt-2 mb-2 rounded-xs bg-neutral-900 shadow-lg ring-1 ring-neutral-700">
      <div className='flex items-center justify-center gap-6 '>
        <div onClick={handlePrev}><i class="fa-solid fa-arrow-left"></i></div>
        <div>{page_no}</div>
        <div onClick={handleNext}><i class="fa-solid fa-arrow-right"></i></div>
      </div>
    </div>
  );
}

export default Pagination;
