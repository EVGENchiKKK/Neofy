import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { InputText } from '../../components/inputs/InputText';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../store/userSlice';
import { useEffect } from 'react';
import strelLevoBack from './../../image/icons/StrelLevoBack.png';
import Logo from './../../image/img/Иконка муз.дорожки.png';
import './../../styles/login-form.css';

export const LoginPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, error, isAuthenticated } = useSelector((state) => state.user);

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            email: "",
            password: ""
        }
    });

    // Автоматический редирект, если пользователь уже вошёл
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/home', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const onSubmit = (formData) => {
        dispatch(login(formData));
    };

    return (
        <main className="formPage">
            <div className="formContainer login">
                <div className="formWrapper left">
                    <div className="wrapperBackToHome login">
                        <Link to="/home" className="backToHome">
                            <img src={strelLevoBack} alt="" />Вернуться на главную
                        </Link>
                    </div>
                    <div className="formMain">
                        <div className="headerForm">
                            <h1>Вход</h1>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="bodyForm">
                                <div className="wrapperInpLog">
                                    <InputText
                                        errors={errors}
                                        placeholder="Email..."
                                        label="Ваш email:"
                                        id="email"
                                        register={register}
                                        validation={{
                                            required: "Поле обязательно",
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: "Неверный формат"
                                            },
                                            minLength: {
                                                value: 6,
                                                message: "Email должен содержать минимум 6 символов"
                                            }
                                        }}
                                    />
                                </div>
                                <div className="wrapperInpLog">
                                    <InputText
                                        type="password"
                                        errors={errors}
                                        placeholder="Пароль..."
                                        label="Ваш пароль:"
                                        id="password"
                                        register={register}
                                        validation={{
                                            required: "Поле обязательно",
                                            minLength: {
                                                value: 6,
                                                message: "Пароль должен содержать минимум 6 символов"
                                            }
                                        }}
                                    />
                                </div>
                                <div className="remembermeWrapper">
                                    <input type="checkbox" className="remembermeInp" />
                                    <p className="remembermeText">Запомнить меня</p>
                                </div>
                            </div>
                            <div className="footerForm login">
                                <button
                                    type="submit"
                                    className="btnFormSubmit login"
                                    disabled={status === 'loading'}
                                >
                                    {status === 'loading' ? 'Вход...' : 'Войти'}
                                </button>
                                {error && (
                                    <p className="errorMes" style={{ textAlign: 'center', color: 'red' }}>
                                        {error}
                                    </p>
                                )}
                                <p className="textRouteReg">
                                    Ты ещё не зарегистрирован? <Link to="/register"><i>Исправь это</i></Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="formWrapper right">
                    <div className="wrapperImgReg">
                        <div className="logoContainerPrem form">
                            <img src={Logo} alt="" />
                            <span>Neofy</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};