import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class Navbar {
  isMobileMenuOpen = signal<boolean>(false);
  toggleMobileMenu() {
    this.isMobileMenuOpen.update(prev => !prev);
  }
  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }
}
