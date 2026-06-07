import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderLink } from '../controls/header-link/header-link';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-header',
  imports: [HeaderLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  user: any;

  isMobile = window.innerWidth < 1100;
  menuOpen = false;
  headerBackground = 'transparent';
  homeIcon = '/assets/images/home-line.png';
  focusIcon = '/assets/images/target-04.png';
  rewardIcon = '/assets/images/trophy-01.png';
  profileIcon = '/assets/images/user-03.png';
  statisticIcon = '/assets/images/bar-line-chart.png';
  pricingIcon = '/assets/images/diamond-01.png';
  logoutIcon = '/assets/images/log-out-01.png';
  iIcon = '/assets/images/i.png';
  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.user = this.auth.isAuthenticated();
    this.updateIsMobile();
  }

  // ✅ replace manual resize listener
  @HostListener('window:resize')
  onResize(): void {
    this.updateIsMobile();
  }

  private updateIsMobile(): void {
    this.isMobile = window.innerWidth < 1100;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  // scroll listener
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.headerBackground = window.scrollY > 20 ? 'rgba(221, 226, 190, 0.8)' : 'transparent';
  }

  handleLoginClick(): void {
    this.router.navigate(['/signin']);
  }

  handleSignUpClick(): void {
    this.router.navigate(['/signup']);
  }
  logout() {
    this.auth.logout();
    this.user = false;
  }
}
