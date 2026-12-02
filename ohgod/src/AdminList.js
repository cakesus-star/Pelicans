import Constanta from "./components/mem";
import DropMenu from "./components/menu/SideMenu";
import AdminsBack from "./AdminsBack";
import Layout from "./Layot";
import "./Friends.css";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
const Admins = () => {
        const [ListData, setListData] = useState(null);
        const [error, setError] = useState('');
        const [Member, setMember] = useState([]);
        const navigate = useNavigate();
        const { id } = useParams();
        useEffect(() => {
            const fetchProfile = async () => {
                const token = sessionStorage.getItem('token');
                if (!token) {
                    navigate('/', { replace: true });
                    return;
                }
                try {
                    const resMembers = await fetch(`http://localhost:5002/api/discussions/${id}/members`, {
                        method: 'GET',
                        headers: {
                            'Authorization' : `Bearer ${token}`
                        }
                    });
                    const MembersData = await resMembers.json();
                    setListData(MembersData);
                    if (!resMembers.ok) throw new Error ("Ошибка загрузки участников");
                    const userPromises = MembersData.map(member =>
                        fetch(`http://localhost:5001/api/user/${member.userId}/public`, {
                            method: 'GET',
                            headers: { 'Authorization': `Bearer ${token}` }
                        })
                            .then(res => res.ok ? res.json() : null) // Если ошибка то null
                            .catch(() => null)
                    );
                    const usersData = await Promise.all(userPromises);
                    const combinedMembers = MembersData.map(discussion_member => {
                        const userInfo = usersData.find(user => user !== null && String(user.id) === String(discussion_member.userId));
                        return{
                            ...discussion_member, 
                            fullname: userInfo.fullname
                        };
                    });
                    setMember(combinedMembers);
                }
                    catch (err) {
                        setError('Сервер недоступен');
                    }
                };
            fetchProfile();
        }, [id, navigate]);
        if (!ListData && !error) {
            return <div style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка...</div>;
        }
        if (error) {
            return <div style={{ color: 'red', textAlign: 'center', marginTop: '50px' }}>{error}</div>;
        }
        const Admins = Member.filter(discussion_member => discussion_member.role === 'ADMIN')

    return (
        <Layout background={<AdminsBack/>}>
            <Constanta />
             <DropMenu />
            <div className="Header-Group"/>
            <div className="Friend-List">
                <h2 className="FriendTitle">Список Админов</h2>
                <div className="FriendList">
                    {Admins.map((discussion_member) => (
                            <div className="FriendItem" key={discussion_member.userId}>
                                <div className="FriendAvatar"></div>
                                <span className="FriendName">{discussion_member.fullname}</span>
                            </div>
                        ))};
                </div>
                </div>
        </Layout>
    )
}
export default Admins;