
// import { useState } from "react";
// import { onSubmitLogin } from "../api/api";

// export const useLogin = () => {
//     const [data, setData] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);

//     const login = async (credentials) => {
//         try {
//             setLoading(true);
//             const response = await onSubmitLogin(credentials);
//             setData(response.data);
//         } catch (err) {
//             const message = err.response?.data?.error || 'Неверный email или пароль';
//             setError(message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return { login, loading, error, data }
// }