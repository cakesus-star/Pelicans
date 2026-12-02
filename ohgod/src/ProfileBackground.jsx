import { useNavigate } from "react-router-dom";
import "./Profile.css"
const ProfileBack = () => {
    const navigate = useNavigate();
    const friendHandler = () => {
        navigate('/home/profile/friends')
    }
    const groupHandler = () => {
        navigate('/home/profile/groupList')
    }
    return (
        <div className="ProfileBack">
            <div className="ProfileHeader"/>
            <div className="Friend-ListProf">
                <h2 className="FriendsTitle">Список друзей</h2>

                <div className="FriendsList">
                    {[
                        { id: 1, name: "Вася Пупкин" },
                        { id: 2, name: "Вася Пупкин" },
                        { id: 3, name: "Вася Пупкин" },
                        { id: 4, name: "Вася Пупкин" }
                    ].map((friend) => (
                        <div className="FriendItem" key={friend.id}>
                            <div className="FriendAvatar"></div>
                            <span className="FriendName">{friend.name}</span>
                        </div>
                    ))}
                </div>
                <button className="FriendsDots"
                type='button'
                onClick={friendHandler}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
            <div className="Group-ListProf">
                <h2 className="FriendsTitle">Список групп</h2>
                <div className="FriendsList">
                    {[
                        { id: 5, name: "Группа1" },
                        { id: 6, name: "Группа2" },
                        { id: 7, name: "Группа3" },
                        { id: 8, name: "Группа4" }
                    ].map((group) => (
                        <div className="FriendItem" key={group.id}>
                            <div className="FriendAvatar"></div>
                            <span className="FriendName">{group.name}</span>
                        </div>
                    ))}
                </div>
                <button className="FriendsDots" type='button' onClick={groupHandler}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
    )
}
export default ProfileBack;