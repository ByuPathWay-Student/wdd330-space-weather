import { createHeaderFooter } from "./header-footer.mjs";
import { loadMoonApi, loadSpaceWeatherAPI } from "./load-api.mjs";

loadSpaceWeatherAPI();
loadMoonApi();
createHeaderFooter();