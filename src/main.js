import { createApp } from "vue";
import App from "./App.vue";
import "./assets/style/main.css";
import "./assets/style/_fonts.scss";
import "./assets/style/_global.scss";
import "./assets/style/_variables.scss";
import AOS from "aos";
import "aos/dist/aos.css";
AOS.init({
  charset: 10,
});

createApp(App).mount("#app");
