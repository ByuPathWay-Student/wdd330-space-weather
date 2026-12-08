import { createHeaderFooter } from "./header-footer.mjs";
import { loadMoonApi, loadSpaceWeatherAPI } from "./load-api.mjs";
import { loadWelcomeMsg } from "./get-local-storage.mjs";

loadWelcomeMsg();
loadSpaceWeatherAPI();
loadMoonApi();
createHeaderFooter();