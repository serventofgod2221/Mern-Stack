import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header-link',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './header-link.html',
})
export class HeaderLink {
  @Input() title: string = '';
  @Input() url: string = '';
  @Input() iconSrc: string = '';
  @Input() className: string = '';
}
