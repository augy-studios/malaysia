// What is liquid glass here: the top bar, the dialogs and the full screen
// map's floating buttons. The cards are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [".topbar", ".modal", ".glass-btn", ".tray-tab"],
});
