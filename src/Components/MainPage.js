import Header from "./Header";
import PersonalisedInfo from "./PersonalisedInfo";
import styles from "./MainPage.module.css";

const MainPage = () => (
  <div>
    <Header />
    <div className={styles.dashboardContainer}>
      <PersonalisedInfo />
    </div>
  </div>
);

export default MainPage;
