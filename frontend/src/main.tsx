/* Élément <hanode-panel> chargé par Home Assistant (dans une iframe). */
import flowStyles from "@xyflow/react/dist/style.css?inline";
import { createRoot, type Root } from "react-dom/client";
import { App } from "./App";
import { setHass } from "./lib";
import styles from "./styles.css?inline";
import type { Hass } from "./types";

class HANodePanel extends HTMLElement {
  private root: Root | null = null;
  private ready = false;
  private isNarrow = false;

  set hass(value: Hass) {
    setHass(value);
    if (!this.ready) {
      this.ready = true;
      this.render();
    }
  }

  set narrow(value: boolean) {
    if (value === this.isNarrow) return;
    this.isNarrow = value;
    this.render();
  }

  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const style = document.createElement("style");
      style.id = "hanode-styles";
      style.textContent = flowStyles + styles;
      document.head.appendChild(style);
    }
    this.root ??= createRoot(this);
    this.render();
  }

  disconnectedCallback() {
    // Différé : Home Assistant peut simplement déplacer l'élément.
    setTimeout(() => {
      if (!this.isConnected) {
        this.root?.unmount();
        this.root = null;
      }
    });
  }

  private render() {
    if (!this.ready || !this.root) return;
    this.root.render(
      <App
        narrow={this.isNarrow}
        onMenu={() => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }))}
      />,
    );
  }
}

if (!customElements.get("hanode-panel")) customElements.define("hanode-panel", HANodePanel);
