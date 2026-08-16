import { InputText } from "../../components/inputs/InputText";

export const FormStageTree = ({ register, errors, password }) => {
    return (
        <div className="stageRegOne">

            <InputText type={"date"} errors={errors} placeholder={'Дата рождения...'} label={"Ваш день рождения"} id={"dateDr"} register={register} validation={{
                required: 'Ваш день рождения...',
            }} />
            <InputText type={"password"} errors={errors} placeholder={'Пароль...'} label={"Придуймайте пароль"} id={"password"} register={register} validation={{
                required: 'Поле обязательно',
                minLength: {
                    value: 6,
                    message: "Пароль должен сожержать минимум 6 символов"
                }
            }} />
            <InputText type={"password"} errors={errors} placeholder={'Повторите пароль...'} label={"Повторите пароль"} id={"confirmPassword"} register={register} validation={{
                required: 'Поле обязательно',
                validate: value => value === password || "Пароли не совпадают"
            }} />
        </div>
    )
};