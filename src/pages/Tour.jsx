import React from 'react';
import PageWrapper from '../components/PageWrapper';
import './Page.css';

const Tour = () => {
  return (
    <PageWrapper>
      <div className="content-container">
        <h1>Tour Dates</h1>
        <p>This is the tour page. Upcoming shows will be listed here.</p>
      </div>
    </PageWrapper>
  );
};

export default Tour;
