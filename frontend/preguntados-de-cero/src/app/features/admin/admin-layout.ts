import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SessionService } from '@/app/core/services/session/session.service';
import { UnsavedChangesService } from '@/app/core/services/unsaved-changes/unsaved-changes.service';
import { ConfirmModal } from '@/app/shared/components/confirm-modal/confirm-modal';
import { AdminNavbar } from './components/admin-navbar/admin-navbar';
import { ADMIN_SECTIONS } from './admin-sections';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, AdminNavbar, ConfirmModal],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  private session = inject(SessionService);
  protected unsavedChanges = inject(UnsavedChangesService);

  protected sections = ADMIN_SECTIONS;
  protected confirmingLogout = signal(false);

  protected onLogout() {
    if (this.unsavedChanges.hasChanges()) {
      this.confirmingLogout.set(true);
    } else {
      this.session.logout();
    }
  }

  protected cancelLogout() {
    this.confirmingLogout.set(false);
  }

  protected confirmLogout() {
    this.confirmingLogout.set(false);
    this.session.logout();
  }
}
