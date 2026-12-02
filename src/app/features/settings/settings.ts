
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type SettingsTab = 'Account' | 'Notifications' | 'Privacy' | 'Appearance';

interface AccountSettings {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  timezone: string;
  language: string;
}

interface NotificationSettings {
  jobMatches: boolean;
  freelanceMatches: boolean;
  applicationUpdates: boolean;
  interviewReminders: boolean;
  weeklyDigest: boolean;
  productAnnouncements: boolean;
  emailNotifications: boolean;
  inAppNotifications: boolean;
}

interface PrivacySettings {
  profileVisibility: 'Public' | 'Private' | 'Employers Only';
  showEmail: boolean;
  showPhone: boolean;
  allowRecruiterContact: boolean;
  showResume: boolean;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {
  activeTab: SettingsTab = 'Account';
  saveMessage = '';

  account: AccountSettings = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    timezone: 'Asia/Karachi',
    language: 'English'
  };

  notifications: NotificationSettings = {
    jobMatches: true,
    freelanceMatches: true,
    applicationUpdates: true,
    interviewReminders: true,
    weeklyDigest: false,
    productAnnouncements: false,
    emailNotifications: true,
    inAppNotifications: true
  };

  privacy: PrivacySettings = {
    profileVisibility: 'Employers Only',
    showEmail: false,
    showPhone: false,
    allowRecruiterContact: true,
    showResume: true
  };

  appearance = {
    compactMode: false,
    showAnimations: true
  };

  readonly tabs: SettingsTab[] = [
    'Account',
    'Notifications',
    'Privacy',
    'Appearance'
  ];

  setTab(tab: SettingsTab): void {
    this.activeTab = tab;
    this.saveMessage = '';
  }

  saveSettings(): void {
    if (
      this.activeTab === 'Account' &&
      (!this.account.firstName.trim() ||
       !this.account.lastName.trim() ||
       !this.account.email.trim())
    ) {
      this.saveMessage = 'Please complete your required account fields.';
      return;
    }

    // Backend persistence will be implemented during integration.
    this.saveMessage =
      'Settings updated in this session. Backend persistence is not connected yet.';
  }

  resetCurrentSection(): void {
    switch (this.activeTab) {
      case 'Account':
        this.account = {
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          timezone: 'Asia/Karachi',
          language: 'English'
        };
        break;

      case 'Notifications':
        this.notifications = {
          jobMatches: true,
          freelanceMatches: true,
          applicationUpdates: true,
          interviewReminders: true,
          weeklyDigest: false,
          productAnnouncements: false,
          emailNotifications: true,
          inAppNotifications: true
        };
        break;

      case 'Privacy':
        this.privacy = {
          profileVisibility: 'Employers Only',
          showEmail: false,
          showPhone: false,
          allowRecruiterContact: true,
          showResume: true
        };
        break;

      case 'Appearance':
        this.appearance = {
          compactMode: false,
          showAnimations: true
        };
        break;
    }

    this.saveMessage = 'Current section restored to its default values.';
  }
}
