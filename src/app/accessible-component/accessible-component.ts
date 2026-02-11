import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-accessible-component',
  imports: [],
  templateUrl: './accessible-component.html',
  styleUrl: './accessible-component.scss',
})
export class AccessibleComponent {

  @Input() items: { title: string; content: string; }[]=[];
  activeIndex: number |  null = null;

  toggle(index: number){
     this.activeIndex =  this.activeIndex===index ? null : index;
  }

  isExpanded(index: number): boolean{
    return this.activeIndex === index;
  }

  handleKey(event: KeyboardEvent,index: number){
    const key = event.key;
    switch(key){
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggle(index);
        break;
      case 'Escape':
        this.activeIndex = null;
        break;
      case 'ArrowDown':
        event.preventDefault();
        const next = (index + 1) % this.items.length;
        (document.getElementById(`accordion-header-${next}`) as HTMLElement).focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        const prev = (index - 1 + this.items.length) % this.items.length;
        (document.getElementById(`accordion-header-${prev}`) as HTMLElement).focus();
        break;
    }
  }

}
