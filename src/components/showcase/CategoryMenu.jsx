import { useNavigate } from 'react-router-dom';
import FlowingMenu from '../work/FlowingMenu';
import { visibleCategories } from '../../data/categories';
import './CategoryMenu.css';

// The Work page's flowing menu, reused as the switcher between kinds of work.
const CategoryMenu = ({ current }) => {
  const navigate = useNavigate();
  const list = visibleCategories.filter((c) => c.id !== current);

  return (
    <div className="category-menu" style={{ '--rows': list.length }}>
      <FlowingMenu
        speed={12}
        items={list.map((c) => ({
          link: c.path,
          text: c.label,
          image: c.cover,
          onClick: () => navigate(c.path)
        }))}
      />
    </div>
  );
};

export default CategoryMenu;
