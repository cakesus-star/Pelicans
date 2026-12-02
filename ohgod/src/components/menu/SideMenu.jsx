import { useState } from 'react';
import './SideMenu.css'; // Подключаем стили
import homes from './home.png';
import populars from './popular.png';
import profiles from './profile.png';
import { createPortal } from 'react-dom';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import CreateGroup from "./GroupCreating";
const icons = {
  home: homes,
  popular: populars,
  profile: profiles,
};

export default function SideMenu() {
  const storedUser = JSON.parse(sessionStorage.getItem('user'));
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [isModalOpen, setisModalOpen] = useState(false);
  return (
    <>
      <div className="menu-container">
        <div className={`line ${open ? 'unvis' : ''}`}></div>
        <button
          className={`WaveButton ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
        />
        <nav className={`side-menu ${open ? 'active' : ''}`}>
          <ul className="menu-list">
            <li>
              <NavLink to={`/home/${storedUser.id}`} end className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
                <div className="icon"><img src={icons.home} alt="" /></div>
                <span>Домашняя страница</span>
              </NavLink>
            </li>
            <li>
              <NavLink to={`/home/popular/${storedUser.id}`} className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
                <div className="icon"><img src={icons.popular} alt="" /></div>
                <span>Популярное</span>
              </NavLink>
            </li>
            <li>
              <NavLink to={`/home/profile/${storedUser.id}`} className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
                <div className="icon"><img src={icons.profile} alt="" /></div>
                <span>Профиль</span>
              </NavLink>
            </li>
            <li>
              <div className={`groupBut ${isModalOpen ? 'active' : ''}`} onClick={() => setisModalOpen(true)}>
                <div className='iconPen' />
                <span>Создать группу</span>
              </div>
            </li>
          </ul>
        </nav>
      </div>
      {isModalOpen && createPortal(
        <CreateGroup
          onClose={() => setisModalOpen(false)}
          onSubmit={(data) => {
            setisModalOpen(false);
            navigate(`/home/group`);
          }}
        />,
        document.body
      )}
    </>
  )
}