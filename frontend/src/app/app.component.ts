
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { RegistrationService } from './services/registration.service';
import { Registration } from './models/registration.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  registrations: Registration[] = [];
  searchTerm = '';

  loading = false;



  saving = false;
  deleting = false;

  errorMessage = '';
  successMessage = '';

  showForm = false;
  editingId: number | null = null;

  // Delete confirmation modal
  showDeleteModal = false;
  registrationToDelete: Registration | null = null;

  newRegistration = {
    studentName: '',
    class: '',
    section: '',
    studentPhone: '',
    guardianPhone: '',
    status: 'Pending' as 'Pending' | 'Confirmed'
  };

  constructor(
    private registrationService: RegistrationService
  ) {}

  ngOnInit(): void {
    this.loadRegistrations();
  }

  getConfirmedCount(): number {
    return this.registrations.filter(
      registration => registration.status === 'Confirmed'
    ).length;
  }

  getPendingCount(): number {
    return this.registrations.filter(
      registration => registration.status === 'Pending'
    ).length;
  }

  get filteredRegistrations(): Registration[] {
  const term = this.searchTerm.trim().toLowerCase();

  if (!term) {
    return this.registrations;
  }

  return this.registrations.filter(registration =>
    registration.studentName.toLowerCase().includes(term)
  );
}

  loadRegistrations(): void {
    this.loading = true;
    this.errorMessage = '';

    this.registrationService.getRegistrations().subscribe({

      next: (data) => {
        this.registrations = data;
        this.loading = false;
      },

      error: (error) => {
        console.error('GET API Error:', error);
        this.errorMessage =
          'Unable to load registrations. Check backend connection.';
        this.loading = false;
      }

    });
  }

  openForm(): void {
    this.resetForm();
    this.editingId = null;
    this.showForm = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.errorMessage = '';
    this.resetForm();
  }

  resetForm(): void {
    this.newRegistration = {
      studentName: '',
      class: '',
      section: '',
      studentPhone: '',
      guardianPhone: '',
      status: 'Pending'
    };
  }

  editRegistration(registration: Registration): void {
    this.editingId = registration.id;

    this.newRegistration = {
      studentName: registration.studentName,
      class: registration.class,
      section: registration.section,
      studentPhone: registration.studentPhone,
      guardianPhone: registration.guardianPhone,
      status: registration.status
    };

    this.showForm = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  submitRegistration(): void {

    if (this.saving) {
      return;
    }

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const registration = {
      ...this.newRegistration
    } as Registration;

    if (this.editingId !== null) {

      this.registrationService.updateRegistration(
        this.editingId,
        registration
      ).subscribe({

        next: () => {
          this.saving = false;
          this.showForm = false;
          this.editingId = null;
          this.resetForm();

          this.successMessage =
            'Student registration updated successfully!';

          this.loadRegistrations();
        },

        error: (error) => {
          console.error('UPDATE API Error:', error);
          this.saving = false;
          this.errorMessage = 'Unable to update registration.';
        }

      });

    } else {

      this.registrationService.createRegistration(
        registration
      ).subscribe({

        next: () => {
          this.saving = false;
          this.showForm = false;
          this.resetForm();

          this.successMessage =
            'Student registration added successfully!';

          this.loadRegistrations();
        },

        error: (error) => {
          console.error('POST API Error:', error);
          this.saving = false;
          this.errorMessage = 'Unable to add registration.';
        }

      });

    }
  }

  // Open website confirmation modal
  openDeleteModal(registration: Registration): void {
    this.registrationToDelete = registration;
    this.showDeleteModal = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  // Close confirmation modal
  closeDeleteModal(): void {

    if (this.deleting) {
      return;
    }

    this.showDeleteModal = false;
    this.registrationToDelete = null;
  }

  // Confirm and delete registration
  confirmDelete(): void {

    if (!this.registrationToDelete || this.deleting) {
      return;
    }

    this.deleting = true;
    this.errorMessage = '';

    const id = this.registrationToDelete.id;

    this.registrationService.deleteRegistration(id).subscribe({

      next: () => {

        this.deleting = false;
        this.showDeleteModal = false;
        this.registrationToDelete = null;

        if (this.editingId === id) {
          this.closeForm();
        }

        this.successMessage =
          'Student registration deleted successfully!';

        this.loadRegistrations();
      },

      error: (error) => {

        console.error('DELETE API Error:', error);

        this.deleting = false;
        this.showDeleteModal = false;
        this.registrationToDelete = null;

        this.errorMessage = 'Unable to delete registration.';
      }

    });
  }

}
