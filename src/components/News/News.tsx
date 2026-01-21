import { newsItems } from '../../data/sliderData';
import './News.css';

const News = () => {
  return (
    <div className="section-content-item news-zhongxin clearfix">
      <div className="news-tag">
        <p style={{ color: 'blue' }}>CNA NEWS</p>
      </div>
      <div className="news-list">
        {newsItems.map((item, index) => (
          <p key={index} className="new">
            <a className="bfd" href="" title="">
              <span className="news-tit" style={{ color: 'blue' }}>{item.date}</span>
              <span className="news-cont">{item.content}</span>
            </a>
          </p>
        ))}
      </div>
    </div>
  );
};

export default News;
