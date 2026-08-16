import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useRegister } from "./../../hooks/useRegister";
import { FormStageOne } from "./FormStageOne";
import { FormStageTwo } from "./FormStageTwo";
import { FormStageTree } from "./FormStageTree";
import { LoginPage } from "./LoginPage";
import { Link } from "react-router-dom";
import strelLevoBack from './../../image/icons/StrelLevoBack.png';
import strelPravoForm from './../../image/icons/strelPravoForm.png';
import Logo from './../../image/img/Иконка муз.дорожки.png'
import './../../styles/login-form.css';

export const RegisterForm = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pages, setPages] = useState(0);
    const navigate = useNavigate();
    const { register: registerUser, loading, error } = useRegister();
    const { register, handleSubmit, formState: { errors }, trigger, watch } = useForm({
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
            surname: "",
            name: "",
            username: "",
            nationality: "",
            numberPhone: "",
            dateDr: ""
        }
    });

    const titleStage = ["Этап 1", "Этап 2", "Этап 3"];
    const password = watch("password");

    const pageDisplay = () => {
        if (pages === 0) {
            return <FormStageOne register={register} errors={errors}></FormStageOne>
        } else if (pages === 1) {
            return <FormStageTwo register={register} errors={errors}></FormStageTwo>
        } else {
            return <FormStageTree register={register} errors={errors} password={password}></FormStageTree>
        }
    };

    const validateCurrentPage = async () => {
        let arrValidate = [];

        if (pages === 0) {
            arrValidate = ["email", "surname", "name"]
        } else if (pages === 1) {
            arrValidate = ["nationality", "username", "numberPhone"]
        } else {
            arrValidate = ["dateDr", "password", "confirmPassword"]
        }

        const isValid = await trigger(arrValidate);
        return isValid;
    };

    const onSubmit = async (data) => {
        const payload = {
            email: data.email,
            password: data.password,
            country: data.nationality,
            phone_number: data.numberPhone,
            nickname: data.username,
            surname: data.surname,
            name: data.name,
            birthday: data.dateDr
        };

        await registerUser(payload);

        if (!error) {
            alert("Регистрация завершена");
            navigate('/login');
        } else {
            alert(error);
        }
    };

    const handleNext = async () => {
        const isValid = await validateCurrentPage();
        if (isValid) {
            setPages((currPage) => currPage + 1);
        };
    };

    const handleLogin = (loginData) => {
        console.log("Вход выполнен:", loginData);
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
    };

    if (isAuthenticated) {
        return <LoginPage onLogin={handleLogin} onLogout={handleLogout} />
    }

    return (
        <main className="formPage">
            <div className="formContainer">
                <div className="formWrapper left">
                    <div className="wrapperBackToHome">
                        <Link to="/home" className="backToHome"><img src={strelLevoBack} alt="" />Вернуться на главную</Link>
                    </div>
                    <div className="formMain">
                        <div className="headerForm">
                            <h1>Регистрация</h1>
                            <p>{titleStage[pages]}</p>
                        </div>
                        <form action="" onSubmit={handleSubmit(onSubmit)}>
                            <div className="bodyForm" key={pages}>
                                {pageDisplay()}
                            </div>
                            <div className="footerForm">
                                <button
                                    type={pages === titleStage.length - 1 ? "submit" : "button"}
                                    onClick={pages === titleStage.length - 1 ? undefined : handleNext}
                                    className="btnFormSubmit"
                                >
                                    <img src={strelPravoForm} alt="" />
                                </button>
                                <div className="pageStage">
                                    {titleStage.map((title, index) => (
                                        <div key={index}
                                            style={{ opacity: pages === index ? "100%" : "50%" }}
                                            className="stageIndicator"
                                            onClick={() => setPages(index)}>
                                        </div>
                                    ))}
                                </div>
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
    )
}