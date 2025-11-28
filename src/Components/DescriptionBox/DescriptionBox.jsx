import React from "react";


const DescriptionBox = () => {
  return (
    <div className="container my-5">
      {/* Navigator Tabs */}
      <div className="d-flex mb-3">
        <div className="d-flex align-items-center justify-content-center border border-secondary me-2" 
             style={{ width: "171px", height: "70px", fontWeight: 600, fontSize: "16px" }}>
          Description
        </div>
        <div className="d-flex align-items-center justify-content-center border border-secondary bg-light text-secondary" 
             style={{ width: "171px", height: "70px", fontWeight: 600, fontSize: "16px" }}>
          Reviews (122)
        </div>
      </div>

      {/* Description Content */}
      <div className="border border-secondary p-4 pb-5 d-flex flex-column gap-3">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque enim, dolorem dignissimos suscipit quidem reprehenderit recusandae tempore a iste animi est hic placeat labore esse, voluptatem porro quae commodi dolor beatae vero? Itaque quis, consequuntur odit facere id at sed adipisci odio aspernatur molestias possimus magni aliquid, culpa quia. Officiis magnam vero ab deleniti incidunt et quia cum iure dignissimos fugiat? Nesciunt cupiditate nam delectus impedit perferendis sequi mollitia minus.
        </p>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste hic dolorum id officiis nesciunt? Alias sint ullam ducimus ex aperiam maxime recusandae dolorem facere inventore eligendi eveniet nulla possimus officia magnam voluptas error, expedita neque deleniti, magni impedit est nihil.
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
