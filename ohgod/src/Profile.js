import Constanta from "./components/mem";
import DropMenu from "./components/menu/SideMenu";
import ProfileBack from "./ProfileBackground";
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from "react-router-dom";
const Profile = () => {
    const { id } = useParams();
    const [error, setError] = useState('');
    const [userData, setUserData] = useState(null);
    const navigate = useNavigate();
    const currentUser = JSON.parse(sessionStorage.getItem('user'));
    const isMyProfile = currentUser && String(currentUser.id) === String(id);
    useEffect(() => {
        const fetchProfile = async () => {
            const token = sessionStorage.getItem('token');
            if (!token) {
                navigate('/', { replace: true });
                return;
            }
            try {
                const res = await fetch(`http://localhost:5001/api/user/${id}/public`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                const data = await res.json();
                if (!res.ok) {
                    setError(data.message || 'Ошибка загрузки профиля');
                    return;
                }
                setUserData(data);
            }
            catch (err) {
                setError('Сервер недоступен');
            }
        }
        fetchProfile();
    }, [id, navigate]);
    if (!userData && !error) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка...</div>;
}
    if (error) {
        return <div style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>{error}</div>;
    }
    return (
        <div>
            <ProfileBack />
            <Constanta />
            <DropMenu />
            <div className="ProfileInfo">
                <div className="ProfileAva" />
                <div className="UserNames">{userData.fullname}</div>
                <textarea readOnly className="Info-Big" value={userData.description} />
            </div>
            {!isMyProfile && (
                <button
                    type='button'
                    className="FriendButton"
                    onClick={() => alert("Функция пока недоступна")}>
                    Отправить заявку в друзья
                </button>)}

        </div>
    )
}

export default Profile;


