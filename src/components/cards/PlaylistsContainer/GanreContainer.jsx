import Logo from './../../../image/img/Иконка муз.дорожки.png';
import './../../../styles/GanreContainer.css';
import { useCategories } from './useCategories';

export const GanreContainer = () => {
    const { loading, error, genres } = useCategories()

    if (loading) {
        return <div className="ganreContainer">Загрузка жанров...</div>;
    }

    if (error) {
        return <div className="ganreContainer"><p className="error">{error}</p></div>;
    }

    if (!genres.length) {
        return <div className="ganreContainer">Жанры не найдены.</div>;
    }

    return (
        <div className="ganreContainer">
            {genres.map((genre) => (
                <div key={genre.id} className="ganreCard">
                    {genre.icons && genre.icons.length > 0 && (
                        <div
                            className="ganreCard__bg"
                            style={{
                                backgroundImage: `url(${genre.icons[0].url})`,
                            }}
                        />
                    )}
                    <img src={Logo} alt="Play" className="ganreCard__logo" />
                    <span className="ganreCard__title">{genre.name}</span>
                </div>
            ))}
        </div>
    );
};