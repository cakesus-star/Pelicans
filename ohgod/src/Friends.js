import Constanta from "./components/mem";
import DropMenu from "./components/menu/SideMenu";
import FriendBack from "./FriendBackend";
import Layout from "./Layot";
import "./Friends.css";
const Friends = () => {
    return (
        <Layout background={<FriendBack/>}>
            <Constanta />
             <DropMenu />
            <div className="FriendsHead"/>
            <div className="Friend-List">
                <h2 className="FriendTitle">Список друзей</h2>
                <h2 className="FriendTitle" style={{fontSize: '17px'}}>Здесь пока пусто...</h2>
                </div>
        </Layout>
    )
}
export default Friends;