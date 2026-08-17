import React from 'react';
import vkLogo from './../image/icons/icons8-vk-144.png';
import tgLogo from './../image/icons/icons8-телеграмма-app-96.png';
import youTubeLogo from './../image/icons/icons8-youtube-96.png';
import navTopIcon from './../image/icons/navTop.png';
import Logo from './../image/img/Иконка муз.дорожки.png';
import './../styles/Footer.css';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className='footer'>
      <div className="topSection">
        <nav className='navFoot'>
          <ul>
            <li><Link to="/home">Главная</Link></li>
            <li><Link to='/brows'>Просмотр</Link></li>
            <li><Link to='/mymusic'>Моя музыка</Link></li>
            <li><Link to='/opening'>Открой для себя</Link></li>
            <li><Link to='/premium'>Премиум</Link></li>
            <li><Link to='/contactUs'>Связаться с нами</Link></li>
          </ul>

        </nav>
        <div className="socSeti">
          <a href="https://vk.com" target="_blank" rel="noreferrer"><img className='socLogo' src={vkLogo} alt="VK" /></a>
          <hr />
          <a href="https://t.me" target="_blank" rel="noreferrer"><img className='socLogo' src={tgLogo} alt="Telegram" /></a>
          <hr />
          <a href="https://youtube.com" target="_blank" rel="noreferrer"><img className='socLogo' src={youTubeLogo} alt="YouTube" /></a>
        </div>
      </div>
      <div className="topSection bottom">
        <div className='logoFot'>
          <Link to="/home"><img className='logo' src={Logo} alt="Neofy" /></Link>
          <span>© 2025 Neofy. Все права защищены.</span>
        </div>
        <a className='navTopWrapper' href="#"><img className='navTopIcon' src={navTopIcon} alt="" /></a>
      </div>
    </footer>
  );
}
