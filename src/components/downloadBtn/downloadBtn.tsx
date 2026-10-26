import { faDownload } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import "./download-btn.css"
const DownloadButton = () => {
  const handleDownload = () => {

    const fileUrl = '/Moatasim-Ashraf-26.pdf';
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'Moatasim-Ashraf-26.pdf';
    link.click();
  };

  return (
    <button 
        onClick={handleDownload} 
        className="download-btn"
        title='Download Resume'
    >
        <FontAwesomeIcon icon={faDownload} />
    </button>
  );
};

export default DownloadButton;