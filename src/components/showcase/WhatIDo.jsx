import CategoryMenu from './CategoryMenu';
import { visibleCategories } from '../../data/categories';

const WhatIDo = () =>
  visibleCategories.length > 1 ? (
    <section className="what-i-do section--dark" id="what-i-do">
      <div className="container">
        <div className="what-i-do-header">
          <span className="diamond" />
          <h2 className="section-title">What I Do</h2>
        </div>
      </div>
      <CategoryMenu />
    </section>
  ) : null;

export default WhatIDo;
