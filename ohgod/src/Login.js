import { useEffect, useState } from "react";
import MyButton from "./components/MyButton";
import MyInputMain from "./components/MyInputMain";
import "./Login.css"
import EyeOpen from "./EyeOpen.png";
import EyeClose from "./EyeClose.png";
import { useNavigate } from "react-router-dom";
import LoginBackground from "./logBack";
import DescInput from "./components/DescInput";

const Login = () => {
    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            navigate('/home/:id', { replace: true });
        }
    }, []);
    const [serverError, setServerError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const loginHandler = async () => { //и для тебя тоже ярик
        setServerError('');
        setIsLoading(true);
        try {
            const res = await fetch('http://localhost:5001/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (!res.ok) {
                setServerError(data.message || 'Ошибка входа');
                return;
            }
            sessionStorage.setItem('token', data.token);
            sessionStorage.setItem('user', JSON.stringify(data.user));
            navigate(`/home/${data.user.id}`, { replace: true });
        } catch (err) {
            setServerError('Сервер недоступен');
        } finally {
            setIsLoading(false);
        };
    }

    const registerHandler = async () => { //Ярик это все для тебя >:(
        setServerError('');
        setIsLoading(true);
        try {
            const res = await fetch('http://localhost:5001/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: newEmail,
                    password: newPassword,
                    fullname: Fullname,
                    description: descript
                })
            });

            const data = await res.json();

            if (!res.ok) {
                setnewEmailError(data.message || 'Почта уже занята');
                setStep('registration');
                return;
            }
            setStep('congratulation');
        } catch (err) {
            setServerError('Сервер недоступен');
        } finally {
            setIsLoading(false);
        }
    };
    const [Fullname, setFullname] = useState()
    const [DirtyFull, setDirtyFull] = useState(false)
    const [ErrorFull, setErrorFull] = useState("Заполните Имя фамилию, пожалуйста")
    const [descript, setDescript] = useState()
    const [DirtyDiscript, setDirtyDescript] = useState(false)
    const [ErrorDis, setErrorDis] = useState("Строка с описанием не может быть пустой")

    const [newEmail, setnewEmail] = useState("")
    const [newEmailError, setnewEmailError] = useState("Строка с email не может быть пустой")
    const [newEmailDirty, setnewEmailDirty] = useState(false)
    const [newPassword, setnewPassword] = useState("")
    const [secondPassword, setsecondPassword] = useState("")
    const [newPasswordDirty, setnewPasswordDirty] = useState(false)
    const [newPasswordError, setnewPasswordError] = useState("Строка с паролем не может быть пустой")
    const [SecondError, setSecondError] = useState("Пароли должны совпадать")
    const [SecondPasswordDirty, setSecondPasswordDirty] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [EmailDitry, setEmailDirty] = useState(false)
    const [PasswordDirty, setPasswordDirty] = useState(false)
    const [EmailError, setEmailError] = useState("Строка с email не может быть пустой")
    const [PasswordError, setPasswordError] = useState("Строка с паролем не может быть пустой")
    const [showPassword, setshowPassword] = useState(true)
    const [Step, setStep] = useState('entry') //Чтобы не менять html каждый раз (боже помоги)
    const newPasswordHandler = (e) => {
        setnewPassword(e.target.value)
        if (e.target.value.length < 8) {
            setnewPasswordError("Слишком короткий пароль")
        }
        else {
            setnewPasswordError("")
        }
    }
    const DescriptHandler = (e) => {
        setDescript(e.target.value)
        if (e.target.value.length < 1) {
            setErrorDis("Строка с описанием не может быть пустой")
        }
        else if (e.target.value.length > 100) {
            setErrorDis("Слишком большое описание")
        }
        else {
            setErrorDis("")
        }
    }
    const nickHandler = (e) => {
        setFullname(e.target.value)
        if (e.target.value.length < 1) {
            setErrorFull("Строка с Именем и фамилией не может быть пустой")
        }
        else {
            setErrorFull("")
        }
    }
    const secondPasswordHandler = (e) => {
        setsecondPassword(e.target.value)
        if (e.target.value != newPassword) {
            setSecondError("Пароли должны совпадать")
        }
        else {
            setSecondError("")
        }
    }
    const newemailHandler = (e) => { //добавить ошибку с повтором почт
        setnewEmail(e.target.value)
        const ne = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
        if (!ne.test(String(e.target.value).toLowerCase())) {
            setnewEmailError('Некорректная почта')
        }
        else {
            setnewEmailError("")
        }
    }
    const emailHandler = (e) => {
        setEmail(e.target.value)
        const re = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
        if (!re.test(String(e.target.value).toLowerCase())) {
            setEmailError('Некорректная почта')
        }
        else {
            setEmailError("")
        }
    }

    const [formValid, setformValid] = useState(false)
    useEffect(() => {
        if (EmailError || PasswordError) {
            setformValid(false)
        }
        else {
            setformValid(true)
        }
    })
    const [registrationValid, setregistrationValid] = useState(false)
    useEffect(() => {
        if (newEmailError || newPasswordError || SecondError) {
            setregistrationValid(false)
        }
        else {
            setregistrationValid(true)
        }
    })
    const [MakingValid, setMakingValid] = useState(false)
    useEffect(() => {
        if (ErrorDis || ErrorFull) {
            setMakingValid(false)
        }
        else {
            setMakingValid(true)
        }
    })
    const passwordHandler = (e) => {
        setPassword(e.target.value)
        if (e.target.value.length < 8) {
            setPasswordError('Слишком короткий пароль')
        }
        else {
            setPasswordError("")
        }
    }

    const blurHandler = (e) => {
        switch (e.target.name) {
            case 'email':
                setEmailDirty(true)
                break
            case 'password':
                setPasswordDirty(true)
                break
            case 'newPassword':
                setnewPasswordDirty(true)
                break
            case 'secondPassword':
                setSecondPasswordDirty(true)
                break
            case 'NewEmail':
                setnewEmailDirty(true)
                break
            case 'Nickname':
                setDirtyFull(true)
                break
            case 'description':
                setDirtyDescript(true)
                break
        }
    }
    let content;
    if (Step === 'entry') { //самый начальный экран
        content = (
            <div className="Entry">
                <form style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center' }}>
                    <h1>Pelicans</h1>
                    <div className="input-group">
                        {(EmailDitry && EmailError) && <div className="error-textt">{EmailError}</div>}
                    </div>
                    <MyInputMain
                        onChange={e => emailHandler(e)}
                        onBlur={e => blurHandler(e)}
                        value={email}
                        name="email"
                        type='text'
                        placeholder='Email'
                    />
                    <div className="input-group">
                        {(PasswordDirty && PasswordError) && <div className="error-textt">{PasswordError}</div>}
                    </div>
                    <MyInputMain style={{ position: 'relative', paddingRight: '50px' }}
                        onChange={e => passwordHandler(e)}
                        onBlur={e => blurHandler(e)}
                        value={password}
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder='Пароль'
                    />
                    <button
                        type='button'
                        className="eye-img"
                        onClick={() => setshowPassword(!showPassword)}>
                        <img src={showPassword ? EyeOpen : EyeClose} alt='' />
                    </button>
                    <div className="server-group">
                        {serverError && <div className="error-server">{serverError}</div>}
                    </div>
                    <button type='button' className="text-link" onClick={() => setStep('registration')}>
                        Недавно здесь? Зарегестрируйтесь
                    </button>
                    <MyButton disabled={!formValid || isLoading} onClick={loginHandler}>
                        {isLoading ? "Обработка..." : "Войти"}</MyButton>
                </form>
            </div>
        )
    }
    else if (Step === 'registration') { //добавь сюда потом ошибку с занятым эмэйлом(боже)
        content = (
            <div className="Recovery3">
                <form style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center' }}>
                    <h1 style={{ marginBottom: '20px' }}>Pelicans</h1>
                    <div className="input-group">
                        {(newEmailDirty && newEmailError) && <div className="error-textt">{newEmailError}</div>}
                    </div>
                    <MyInputMain
                        onChange={e => newemailHandler(e)}
                        onBlur={e => blurHandler(e)}
                        value={newEmail}
                        name="NewEmail"
                        type='text'
                        placeholder='Email' />
                    <div className="input-group">
                        {(newPasswordDirty && newPasswordError) && <div className="error-textt">{newPasswordError}</div>}
                    </div>
                    <MyInputMain style={{ position: 'relative', paddingRight: '50px' }}
                        onChange={e => newPasswordHandler(e)}
                        onBlur={e => blurHandler(e)}
                        value={newPassword}
                        name="newPassword"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Введите новый пароль" />
                    <button
                        type='button'
                        className="eye-img-second"
                        onClick={() => setshowPassword(!showPassword)}>
                        <img src={showPassword ? EyeOpen : EyeClose} alt='' />
                    </button>
                    <div className="input-group">
                        {(SecondPasswordDirty && SecondError) && <div className="error-text">{SecondError}</div>}
                    </div>
                    <MyInputMain
                        onChange={e => secondPasswordHandler(e)}
                        onBlur={e => blurHandler(e)}
                        value={secondPassword}
                        name="secondPassword"
                        type="password"
                        placeholder="Введите пароль повторно" />
                    <MyButton disabled={!registrationValid} onClick={() => setStep('AddUser')}>Зарегистрироваться</MyButton>
                </form>
            </div>
        )
    }
    else if (Step === 'AddUser') {
        content = (
            <div className="Making">
                <form style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center' }} key={Step} autoComplete="off">
                    <h1 style={{ marginBottom: '20px' }}>Pelicans</h1>
                    <div className="input-group">
                        {(DirtyFull && ErrorFull) && <div className="error-textt">{ErrorFull}</div>}
                    </div>
                    <MyInputMain
                        onChange={e => nickHandler(e)}
                        onBlur={e => blurHandler(e)}
                        value={Fullname}
                        name="Nickname"
                        type="text"
                        placeholder="Введите Имя и Фамилию" />
                    <div className="input-group">
                        {(DirtyDiscript && ErrorDis) && <div className="error-textt">{ErrorDis}</div>}
                    </div>
                    <DescInput
                        onChange={e => DescriptHandler(e)}
                        onBlur={e => blurHandler(e)}
                        value={descript}
                        type="text"
                        name="description"
                        placeholder="Расскажите о себе" />
                    <MyButton disabled={!MakingValid || isLoading} onClick={registerHandler}>
                        {isLoading ? 'Загрузка...' : 'Подтвердить'}</MyButton>
                </form>
            </div>
        )
    }
    else if (Step === 'congratulation') {
        content = (
            <div className="Congrat">
                <form style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center' }}>
                    <h1 style={{ marginBottom: '20px' }}>Pelicans</h1>
                    <h3>Вы успешно зарегестрировались!</h3>
                    <h3>Вернитесь на главную страницу</h3>
                    <MyButton onClick={() => { setEmail(newEmail); setStep('entry') }}>Вернуться</MyButton>
                </form>
            </div>)
    }
    return (
        <div>
            <LoginBackground />
            <div className="login">{content}</div>
        </div>

    );
}

export default Login;