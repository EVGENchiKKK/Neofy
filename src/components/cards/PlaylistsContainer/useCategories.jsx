import { useEffect, useState } from "react";

export const useCategories = () => {
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        fetch('/GanrePod.json')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to load genres');
                }
                return response.json();
            })
            .then((data) => {
                const localGenres = data?.ganre || [];
                setGenres(localGenres.map((genre) => ({
                    id: genre.id,
                    name: genre.title,
                    icons: [{ url: genre.bgImage }],
                })));
            })
            .catch(() => setError('Не удалось загрузить жанры.'))
            .finally(() => setLoading(false))
    }, [])


    return { genres, loading, error }
}
