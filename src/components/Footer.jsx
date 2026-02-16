import React from 'react'
import styles from "./Footer.module.css"
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.verh}>
        <div className={styles.block1}>
            <h1> Топ категории</h1>
            <p>Тексты и переводы</p>
            <p>Разработка</p>
            <p>Дизайн</p>
            <p>Аудио,видео монтаж</p>
            <p>Соцсети и реклама</p>
            <p>Бизнес и жизнь</p>
            <p>SEO и оптимизация</p>
        </div>
        <div className={styles.block2}>
                    <h1>О проекте </h1>
                    <p> О нас </p>
                    <p>Как это работает</p>
                    <p>Политика приватности</p>
                    <p>Правила Пользование</p>
                    <p>Пресса о нас</p>
          </div>
        <div className={styles.block2}>
            <h1>Поддержка </h1>
            <p>Контакты</p>
            <p>Политика безопасности</p>
            <p>FAQ</p>
        </div>
        <div className={styles.block3}>
            <FaFacebook/> <FaTwitter/> <FaInstagram/> <IoLogoWhatsapp/>
        </div>
      </div>

      <div>
 <p>Copyright @ 2021  |  WorkTap – Worktap.KZ. All Rights Reserved</p>
      </div>
    </div>
  )
}

export default Footer
