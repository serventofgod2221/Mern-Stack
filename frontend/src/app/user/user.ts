import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../core/services/user';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
})
export class UserComponent implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null;
  newUser: User = {
    id: 0,
    name: '',
    email: '',
    role: 'User',
    isActive: true,
  };

  loading = false;
  error: string | null = null;
  successMessage: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;

    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load users. Please try again.';
        this.loading = false;
        console.error('Error loading users:', err);
      },
    });
  }

  addUser(): void {
    if (!this.newUser.name || !this.newUser.email) {
      this.error = 'Name and email are required!';
      return;
    }

    this.loading = true;
    this.error = null;

    this.userService.createUser(this.newUser).subscribe({
      next: (user) => {
        this.users.push(user);
        this.resetForm();
        this.showSuccess('User added successfully!');
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to add user. Please try again.';
        this.loading = false;
        console.error('Error adding user:', err);
      },
    });
  }

  editUser(user: User): void {
    this.selectedUser = { ...user };
  }

  updateUser(): void {
    if (!this.selectedUser) return;

    this.loading = true;
    this.error = null;

    this.userService.updateUser(this.selectedUser.id, this.selectedUser).subscribe({
      next: (updatedUser) => {
        const index = this.users.findIndex((u) => u.id === updatedUser.id);
        if (index !== -1) {
          this.users[index] = updatedUser;
        }
        this.selectedUser = null;
        this.showSuccess('User updated successfully!');
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to update user. Please try again.';
        this.loading = false;
        console.error('Error updating user:', err);
      },
    });
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.loading = true;
      this.error = null;

      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.users = this.users.filter((user) => user.id !== id);
          this.showSuccess('User deleted successfully!');
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to delete user. Please try again.';
          this.loading = false;
          console.error('Error deleting user:', err);
        },
      });
    }
  }

  resetForm(): void {
    this.newUser = {
      id: 0,
      name: '',
      email: '',
      role: 'User',
      isActive: true,
    };
  }

  cancelEdit(): void {
    this.selectedUser = null;
  }

  private showSuccess(message: string): void {
    this.successMessage = message;
    setTimeout(() => {
      this.successMessage = null;
    }, 3000);
  }

  clearError(): void {
    this.error = null;
  }
}
