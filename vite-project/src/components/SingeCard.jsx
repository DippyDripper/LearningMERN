import React from "react";

const SingeCard = ({ name, desc, img }) => {

  return (
    <>
      <div className="col">
        <div className="card">
          <img src={img} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title text-danger">{name}</h5>
            <p className="card-text">{desc}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingeCard;
