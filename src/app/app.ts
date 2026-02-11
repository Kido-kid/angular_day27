import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AccessibleComponent } from "./accessible-component/accessible-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AccessibleComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('accessibility-demo');
  items = [
  { 
    title: 'What is Angular?', 
    content: 'Angular is a framework for building web apps using TypeScript and HTML templates.' 
  },
  { 
    title: 'What is Accessibility?', 
    content: 'Accessibility ensures apps are usable by everyone, including people with disabilities.' 
  },
  { 
    title: 'What is ARIA?', 
    content: 'ARIA provides attributes that improve screen reader support and enhance accessibility.' 
  },
  // { 
  //   title: 'What are Angular Signals?', 
  //   content: 'Signals are a reactive primitive in Angular that help manage state and reactivity more efficiently.' 
  // },
  // { 
  //   title: 'What is Firebase Hosting?', 
  //   content: 'Firebase Hosting is a fast and secure way to deploy web apps with global CDN support.' 
  // },
  // { 
  //   title: 'What are Angular Standalone Components?', 
  //   content: 'Standalone components remove the need for NgModules, simplifying app architecture.' 
  // },
  // { 
  //   title: 'What is WCAG?', 
  //   content: 'WCAG stands for Web Content Accessibility Guidelines, a set of standards for accessible web design.' 
  // },
  // { 
  //   title: 'What is a Route Guard?', 
  //   content: 'Route Guards in Angular control navigation and protect routes based on authentication or roles.' 
  // },
  // { 
  //   title: 'What is JWT?', 
  //   content: 'JSON Web Tokens are used for securely transmitting information between parties as a JSON object.' 
  // },
  // { 
  //   title: 'What is DOMSanitizer?', 
  //   content: 'DOMSanitizer in Angular helps prevent XSS attacks by sanitizing potentially unsafe HTML content.' 
  // }
];

}
