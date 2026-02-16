import React from 'react'
import styles from "./Header.module.css"
function Header() {
  return (
    <div><div className={styles.logo}>
        <img src={image}alt="" />
        <h1>Worktap</h1>
    </div>
    <ul>
        <li>Биржа </li>
        <li>Ворки </li>
        <li>Конкурсы</li>
        <li>Создать ворк</li>
        <li>Создать заказ</li></ul>
        <div className={styles.btn}>
            <button>Регистрация</button>
            <button>Войти</button>       
           </div>
        </div>
  )
}

export default Header