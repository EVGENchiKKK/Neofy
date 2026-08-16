import { InputText } from '../../components/inputs/InputText';
import './../../styles/login-form.css';

export const FormStageOne = ({ register, errors }) => {
    return (
        <div className="stageRegOne">
            <InputText errors={errors} placeholder={'Почта...'} label={"Введите email"} id={"email"} register={register} validation={{
                required: 'Поле обязательно',
                pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Неверный формат"
                },
                minLength: {
                    value: 6,
                    message: "Email должен содержать минимум 6 символов"
                }
            }} />
            <InputText errors={errors} placeholder={'Фамилия...'} label={"Введите фамилию"} id={"surname"} register={register} validation={{
                required: 'Поле обязательно',
                pattern: {
                    value: /^[A-Za-zА-Яа-яЁё\s\-]+$/,
                    message: "Допустимы только буквы, пробелы и дефисы"
                },
                minLength: {
                    value: 2,
                    message: "Фамилия должна содержать минимум 2 символа"
                },
                maxLength: {
                    value: 30,
                    message: "Фамилия не должна превышать 30 символов"
                }
            }} />
            <InputText errors={errors} placeholder={'Имя...'} label={"Введите имя"} id={"name"} register={register} validation={{
                required: 'Поле обязательно',
                pattern: {
                    value: /^[A-Za-zА-Яа-яЁё\s\-]+$/,
                    message: "Допустимы только буквы, пробелы и дефисы"
                },
                minLength: {
                    value: 2,
                    message: "Имя должно содержать минимум 2 символа"
                },
                maxLength: {
                    value: 30,
                    message: "Имя не должно превышать 30 символов"
                }
            }} />
        </div>
    )
};