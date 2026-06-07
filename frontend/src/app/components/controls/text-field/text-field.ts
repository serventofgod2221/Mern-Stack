import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text-field',
  templateUrl: './text-field.html',
  styleUrl: './text-field.css',
  imports: [CommonModule],
})
export class TextField implements OnInit {
  @Input() placeholder: string = '';
  @Input() icon: string = '';
  @Input() type: string = 'text';
  @Input() className: string = '';

  @Output() notify = new EventEmitter<string>();

  isIcon: boolean = false;

  constructor() {}

  ngOnInit(): void {
    this.isIcon = this.icon.trim().length > 0;
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.notify.emit(value);
  }
}
