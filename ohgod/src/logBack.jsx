import './logBack.css'
import Pelican from './Pelican'
import Waves from './wave/Waves';

function LoginBackground() {
    return (
        <div className="logback">
            <div className="sun" />
            <div>
                <Pelican />
            </div>
            <div>
                <Waves />
            </div>
        </div>

    );
}
export default LoginBackground;