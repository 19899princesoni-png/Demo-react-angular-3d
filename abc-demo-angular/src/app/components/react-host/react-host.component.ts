import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import House from './house-model.react';

@Component({
  selector: 'app-react-host',
  standalone: true,
  template: `<div class="p-6 flex flex-col justify-center">
   <h1 class="text-2xl font-bold mt-4">React Component as Element</h1>
  <div id="react-root"></div></div>`
})
export class ReactHostComponent implements AfterViewInit, OnDestroy {
  private root: ReactDOM.Root | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    const container = this.el.nativeElement.querySelector('#react-root');
    if (container) {
      this.root = ReactDOM.createRoot(container);
      this.root.render(React.createElement(House));
    }
  }

  ngOnDestroy() {
    if (this.root) {
      this.root.unmount();
    }
  }
}
