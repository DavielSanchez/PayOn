import React from "react";

function PageTitle({ title, description }) {
  return (
    <>
      <div className="mb-8">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">
          {title}
        </h2>
        <p className="text-sm font-medium text-gray-400 mt-1">{description}</p>
      </div>
    </>
  );
}

export default PageTitle;
