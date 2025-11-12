import React from 'react';

const Info = () => {
  return (
    <div className="about__info grid">
      <div className="about__box">
        <i className='bx bx-award about__icon'></i>
        <h3 className="about__title">Experience</h3>
        <span className="about__subtitle">
          1 Year Java Full Stack Web Development Training (CETPA Infotech Pvt. Ltd.)
        </span>
      </div>

      <div className="about__box">
        <i className='bx bx-briefcase-alt about__icon'></i>
        <h3 className="about__title">Projects</h3>
        <span className="about__subtitle">25+ Completed Projects</span>
      </div>

      <div className="about__box">
        <i className='bx bx-support about__icon'></i>
        <h3 className="about__title">Support</h3>
        <span className="about__subtitle">Available 24/7 Online</span>
      </div>
    </div>
  );
};

export default Info;
