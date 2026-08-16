import { SideBarSection } from "../../navigation/headerAside/headerAside";
import { SearchBar } from "../../components/searchBar/SearchBar";
import { FooterNoVizit } from "../../components/FooterNoVizit";
import { PremiumContainer } from "../../components/cards/PremiumContainer/PremiumContainer";
import { HistoryOp } from "./HistoryOp";
import { useCurrentUser } from "./../../hooks/useCurrentUser";
import { useState } from "react";
import { client } from "./../../api/api";
import { useNavigate } from "react-router-dom";
import "./../../styles/Profile.css";

export const Profile = () => {
  const { user, loading, error } = useCurrentUser();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  if (loading) return <div className="profile-loading">Загрузка...</div>;
  if (error) return <div className="profile-error">Ошибка: {error}</div>;
  if (!user) return <div className="profile-error">Пользователь не найден</div>;

  const handleEditClick = () => {
    setFormData({
      name: user.name || "",
      surname: user.surname || "",
      nickname: user.nickname || "",
      country: user.country || "",
      phone_number: user.phone_number || "",
      birthday: user.birthday || "",
      user_img: user.user_img || ""
    });
    setIsEditing(true);
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setIsEditing(false);
    setMessage("");
  };

  const handleSave = async () => {
    try {
      await client.put(`users/${user.user_id}`, formData);
      setIsEditing(false);
      setMessage("Профиль успешно обновлён!");
      window.location.reload();
    } catch (err) {
      setMessage("Не удалось сохранить изменения");
      console.error("Ошибка обновления:", err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Вы уверены, что хотите удалить свой профиль? Это действие нельзя отменить.")) {
      return;
    }

    try {
      await client.delete("users/me");
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      navigate("/login");
    } catch (err) {
      setMessage("Не удалось удалить профиль");
      console.error("Ошибка удаления:", err);
    }
  };

  return (
    <div className="homePage">
      <div className="wrapperAside">
        <SideBarSection />
      </div>
      <div className="wrapperMain">
        <main className="MyMusicPage">
          <SearchBar />
          <div className="mainMyMusic profile">
            <div
              className="topSectionMyMusic profile"
              style={{
                minHeight: isEditing ? "500px" : "auto",
                transition: "min-height 0.3s ease"
              }}
            >
              <div className="profileContent">
                <div className="imgProfile">
                  <div
                    className="iconImgProfile"
                    style={{
                      backgroundImage: user.user_img
                        ? `url(${user.user_img})`
                        : "none",
                      backgroundColor: user.user_img
                        ? "transparent"
                        : "#535353"
                    }}
                  >
                    {!user.user_img && (
                      <span className="default-avatar">
                        {user.name?.[0]?.toUpperCase() || "?"}
                      </span>
                    )}
                  </div>
                </div>
                <div className="contentProfile">
                  <div className="wraperrUsername">
                    <div className="usernameEmail">
                      {isEditing ? (
                        <>
                          <input
                            name="nickname"
                            value={formData.nickname}
                            onChange={handleChange}
                            className="inpRegForm"
                            style={{ width: "100%", marginBottom: "5px" }}
                          />
                          <input
                            name="email"
                            value={user.email}
                            readOnly
                            className="inpRegForm"
                            style={{ width: "100%", opacity: 0.6 }}
                          />
                        </>
                      ) : (
                        <>
                          <h3 className="username">{user.nickname || user.name}</h3>
                          <p className="email">{user.email}</p>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="infoUser">
                    <div className="infoUserEl">
                      <h4 className="country">Фамилия:</h4>
                      {isEditing ? (
                        <input
                          name="surname"
                          value={formData.surname}
                          onChange={handleChange}
                          className="inpRegForm"
                        />
                      ) : (
                        <p>{user.surname}</p>
                      )}
                    </div>
                    <div className="infoUserEl">
                      <h4 className="country">Имя:</h4>
                      {isEditing ? (
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="inpRegForm"
                        />
                      ) : (
                        <p>{user.name}</p>
                      )}
                    </div>
                    <div className="infoUserEl">
                      <h4 className="country">Страна:</h4>
                      {isEditing ? (
                        <input
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          className="inpRegForm"
                        />
                      ) : (
                        <p>{user.country || "—"}</p>
                      )}
                    </div>
                    <div className="infoUserEl">
                      <h4 className="birthday">Дата рождения:</h4>
                      {isEditing ? (
                        <input
                          name="birthday"
                          type="date"
                          value={formData.birthday}
                          onChange={handleChange}
                          className="inpRegForm"
                        />
                      ) : (
                        <p>{user.birthday || "—"}</p>
                      )}
                    </div>
                    <div className="infoUserEl">
                      <h4 className="numberPhone">Номер телефона:</h4>
                      {isEditing ? (
                        <input
                          name="phone_number"
                          value={formData.phone_number}
                          onChange={handleChange}
                          className="inpRegForm"
                        />
                      ) : (
                        <p>{user.phone_number || "—"}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="editButton">
                  {isEditing ? (
                    <>
                      <button type="button" className="btnEdit" onClick={handleSave}>
                        Сохранить
                      </button>
                      <button type="button" className="btnEdit" onClick={handleCancel}>
                        Отмена
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btnEdit edit" onClick={handleEditClick}>
                        Редактировать профиль
                      </button>
                      <button
                        className="btnEdit delete"
                        onClick={handleDelete}
                        style={{ marginTop: "10px", backgroundColor: "#e53e3e" }}
                      >
                        Удалить профиль
                      </button>
                    </>
                  )}
                </div>
                {message && (
                  <p
                    style={{
                      textAlign: "center",
                      marginTop: "10px",
                      color: message.includes("успешно") ? "green" : "red"
                    }}
                  >
                    {message}
                  </p>
                )}
              </div>
            </div>
            <div className="bottomSectionMyMusic profile">
              <section className="sectionMymusic">
                <h2>План подписки</h2>
                <PremiumContainer collectionPlan="premium" showTitle={false} profile={true} />
              </section>
              <section className="sectionMymusic create">
                <h2>История операций</h2>
                <HistoryOp historyCollection="historyOperation" />
              </section>
            </div>
          </div>
          <FooterNoVizit />
        </main>
      </div>
    </div>
  );
};