import { useState } from "react";
import { onSubmitRegister } from "../api/api";

export const useRegister = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const register = async (userData) => {
        try {
            setLoading(true);
            const response = await onSubmitRegister(userData);
            setData(response.data);
        } catch (err) {
            const message = err.response?.data?.error || 'Ошибка при регистрации';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return { register, loading, error, data };
}