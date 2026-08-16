export const InputText = (props) => {
    const { placeholder, register, id, validation, errors, label, type = 'text' } = props
    return <div className="formInpReg">
        <label htmlFor="numberPhone" className="labelInp">
            <p className="nameInp">{label}</p>
            <input type={type} placeholder={placeholder} id={id} className="inpRegForm"
                {...register(`${id}`, validation)}
            />
            {errors[id] && <p className="errorMes">{errors[id]?.message}</p>}
        </label>
    </div>
}