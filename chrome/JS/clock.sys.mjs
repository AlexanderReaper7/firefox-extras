// ==UserScript==
// @name           Toolbar Clock
// @description    Shows current date and time as a customizable toolbar widget
// @author         AlexanderReaper7
// @version        3.0.0
// @homepageURL    https://github.com/AlexanderReaper7/firefox-extras
// ==/UserScript==

// A background module, so the widget is registered once per process and its
// definition outlives every window. Each window's clock ticks on that window's
// own timer, `win.setInterval`, which Firefox cancels when the window closes.
//
// Version 2 was an @onlyonce .uc.js script. fx-autoconfig loads such a script
// into the first browser window's global, so a bare `setInterval` in onBuild
// put every window's timer on that first window. Closing it stopped the clock
// in every window left open (2026-12-01, frozen at the second the first window
// closed).
import { CustomizableUI } from 'moz-src:///browser/components/customizableui/CustomizableUI.sys.mjs';

const WIDGET_ID = 'toolbar-clock-widget';

function format(d) {
  const weekday = d.toLocaleDateString(undefined, { weekday: 'short' });
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');
  return `${weekday}, ${year}-${month}-${day}, ${hours}:${minutes}:${seconds}`;
}

try {
  CustomizableUI.createWidget({
    id: WIDGET_ID,
    type: 'custom',
    defaultArea: CustomizableUI.AREA_NAVBAR,
    label: 'Clock',
    tooltiptext: 'Current date and time',

    onBuild(doc) {
      const win = doc.defaultView;
      const node = doc.createXULElement('toolbaritem');
      node.id = WIDGET_ID;
      node.setAttribute('label', 'Clock');
      node.setAttribute('align', 'center');

      const label = doc.createXULElement('label');
      label.id = 'toolbar-clock-label';
      label.setAttribute('flex', '1');
      label.style.cssText = 'pointer-events: none; min-width: max-content; color: inherit;';
      node.appendChild(label);

      const update = () => {
        label.textContent = format(new Date());
      };
      update();
      win.setInterval(update, 1000);
      return node;
    },
  });
} catch (ex) {
  console.error('[toolbar-clock] createWidget failed', ex);
}

export {};
