import axios from "axios";
import { useState } from "react";
import './../../styles/headerAside.css';

export const CreatePlaylist = ({ userId, onPlaylistCreated, onClose }) => {
    const [createList, setCreateList] = useState({
        title: '',
        playlist_img: '',
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    // Функция для получения токена из localStorage
    const getAuthToken = () => {
        return localStorage.getItem('authToken') ||
            localStorage.getItem('token') ||
            sessionStorage.getItem('authToken');
    };

    // Создаем экземпляр axios с настройками авторизации
    const api = axios.create({
        baseURL: 'http://localhost:8080/api/v1',
    });

    // Добавляем интерцептор для автоматической подстановки токена
    api.interceptors.request.use(
        (config) => {
            const token = getAuthToken();
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => {
            return Promise.reject(error);
        }
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!createList.title.trim()) {
            setMessage('Введите название плейлиста');
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            const requestData = {
                title: createList.title.trim(),
                user_id: parseInt(userId)
            };

            // Добавляем изображение только если оно указано
            if (createList.playlist_img.trim()) {
                requestData.playlist_img = createList.playlist_img.trim();
            }

            const response = await api.post('/playlists/', requestData);

            setMessage('Плейлист успешно создан!');
            if (onPlaylistCreated) {
                onPlaylistCreated(response.data);
            }

            // Закрываем форму после успешного создания
            if (onClose) {
                setTimeout(() => onClose(), 1500);
            }

            // Очищаем форму
            setCreateList({
                title: '',
                playlist_img: '',
            });
        } catch (error) {
            console.error('Ошибка создания плейлиста:', error);

            if (error.response?.status === 401) {
                setMessage('Ошибка авторизации. Пожалуйста, войдите в систему.');
                // Перенаправление на страницу входа
                // window.location.href = '/login';
            } else {
                setMessage(error.response?.data?.error || 'Ошибка при создании плейлиста');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCreateList(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleClose = () => {
        if (onClose) {
            onClose();
        }
    };

    return (
        <div className="createPlaylistModal">
            <div className="modalHeader">
                <h3>Создать плейлист</h3>
                <button className="closeBtn" onClick={handleClose}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="formGroup">
                    <label htmlFor="title">Название плейлиста:</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={createList.title}
                        onChange={handleChange}
                        placeholder="Введите название плейлиста"
                        required
                        maxLength={255}
                    />
                </div>

                <div className="formGroup">
                    <label htmlFor="playlist_img">Ссылка на изображение (необязательно):</label>
                    <input
                        type="url"
                        id="playlist_img"
                        name="playlist_img"
                        value={createList.playlist_img}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                    />
                </div>

                <div className="formActions">
                    <button type="submit" disabled={loading || !createList.title.trim()}>
                        {loading ? 'Создание...' : 'Создать плейлист'}
                    </button>
                    <button type="button" onClick={handleClose}>Отмена</button>
                </div>

                {message && (
                    <div className={`message ${message.includes('успешно') ? 'success' : 'error'}`}>
                        {message}
                    </div>
                )}
            </form>
        </div>
    );
};