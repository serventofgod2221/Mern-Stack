import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ModalService } from '../../../core/services/modal';
import { TextField } from '../text-field/text-field';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  styleUrls: ['./modal.css'],
})
export class Modal {
  @Input() isOpen = false;
  @Input() Product: any;
  @Input() modalTitle = '';

  @Output() onClose = new EventEmitter<void>();

  constructor(private modalService: ModalService) {
    // Subscribe to the modalState from ModalService
    this.modalService.modalState$.subscribe((state) => {
      this.isOpen = state;
    });
  }
  onBackdropClick() {
    this.close();
  }

  close() {
    this.isOpen = false;
    this.onClose.emit();
  }
}
import { NgClass, NgIf } from '@angular/common';
