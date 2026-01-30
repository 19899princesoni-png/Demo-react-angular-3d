import React from 'react';
import ReactDOM from 'react-dom/client';
import reactToWebComponent from 'react-to-webcomponent';
import WebHouseComponent from './web-components/web-house-component';

// Register the web component only once
if (!customElements.get('web-house-component')) {
  const HouseModelElement = reactToWebComponent(WebHouseComponent, React, ReactDOM);
  customElements.define('web-house-component', HouseModelElement);
}