import React from 'react'
import './Features.css'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
function Features() {
  return (
    <div className="features">
      <div className="featureItem">
        <span className="featureTitle">Revanue</span>
        <div className="featuteContent">
          <div className="featureMoney">$2,415</div>
          <div className="featureRate">
           -11.4 <ArrowDownwardIcon className='negative'/>
          </div>
        </div>
          <span className="featureSub">Compared to last month</span>
      </div>
      <div className="featureItem">
        <span className="featureTitle">Sales</span>
        <div className="featuteContent">
          <div className="featureMoney">$4,415</div>
          <div className="featureRate">
          -1.4 <ArrowDownwardIcon className='negative'/>
          </div>
        </div>
          <span className="featureSub">Compared to last month</span>
      </div>
      <div className="featureItem">
        <span className="featureTitle">Cost</span>
        <div className="featuteContent">
          <div className="featureMoney">$2,22</div>
          <div className="featureRate">
          +2.4 <ArrowUpwardIcon className='positive'/>
          </div>
        </div>
          <span className="featureSub">Compared to last month</span>
      </div>
    </div>
  );
}

export default Features