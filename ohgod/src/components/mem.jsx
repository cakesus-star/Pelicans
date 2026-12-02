import './mem.css';
import { useState } from 'react';
import friends from './friend.png';
import settings from "./setting.png";
import exits from "./exit.png";
import { useNavigate } from 'react-router-dom';
import Search from './Search';
const Icons = {
    friend: friends,
    setting: settings,
    exit: exits,
}

function Constanta() {
    const storedUser = JSON.parse(sessionStorage.getItem('user'));
    const navigate = useNavigate();
    const ExitHandler = () => {
    sessionStorage.clear();
    navigate('/', { replace: true });
};
    const [open, setOpen] = useState(false);
    return (
        <div className="Up">
            <h1 className='h1'>Pelicans</h1>
            <Search/>
            <div className='Ava-wrap'>
                <button
                    className={`Ava ${open ? 'active' : ''}`}
                    onClick={() => setOpen(!open)}
                />
                <nav className={`Ava-menu ${open ? 'active' : ''}`}>
                    <ul className="Menu-list">
                        <li className='Menu-link' onClick={() => navigate(`/home/profile/friends/${storedUser.id}`)}>
                            <div className='Icon'><img src={Icons.friend} alt=''/></div>
                            <span>Друзья</span>
                        </li>
                        <li className="Menu-link" onClick={() => navigate(`/home/profile/settings/${storedUser.id}`)}>
                            <div className='Icon'><img src={Icons.setting} alt=''/></div>
                            <span>Настройки</span>
                        </li>
                        <li className="Menu-link" onClick={ExitHandler} type='button'>
                            <div className='Icon'><img src={Icons.exit} alt=''/></div>
                            <span>Выйти</span>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}
export default Constanta;