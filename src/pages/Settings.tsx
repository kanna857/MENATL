
import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import ProfileSettings from '@/components/Settings/ProfileSettings';
import NotificationSettingsComponent from '@/components/Settings/NotificationSettings';
import PrivacySettings from '@/components/Settings/PrivacySettings';
import AppearanceSettings from '@/components/Settings/AppearanceSettings';
import AboutSection from '@/components/Settings/AboutSection';

interface UserProfile {
  name: string;
  email: string;
}

interface NotificationSettings {
  moodReminders: boolean;
  healthNewsUpdates: boolean;
  taskReminders: boolean;
}

interface PrivacySettingsState {
  dataSharing: boolean;
  analytics: boolean;
}

interface AppearanceSettingsState {
  darkMode: boolean;
  reducedAnimations: boolean;
}

const Settings = () => {
  // State for profile
  const [profile, setProfile] = useState<UserProfile>({
    name: 'John Doe',
    email: 'john.doe@example.com'
  });

  // State for notifications
  const [notifications, setNotifications] = useState<NotificationSettings>({
    moodReminders: true,
    healthNewsUpdates: true,
    taskReminders: false
  });

  // State for privacy
  const [privacy, setPrivacy] = useState<PrivacySettingsState>({
    dataSharing: false,
    analytics: true
  });

  // State for appearance
  const [appearance, setAppearance] = useState<AppearanceSettingsState>({
    darkMode: false,
    reducedAnimations: false
  });

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    const savedNotifications = localStorage.getItem('notificationSettings');
    const savedPrivacy = localStorage.getItem('privacySettings');
    const savedAppearance = localStorage.getItem('appearanceSettings');

    if (savedProfile) setProfile(JSON.parse(savedProfile));
    if (savedNotifications) setNotifications(JSON.parse(savedNotifications));
    if (savedPrivacy) setPrivacy(JSON.parse(savedPrivacy));
    if (savedAppearance) setAppearance(JSON.parse(savedAppearance));
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('notificationSettings', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('privacySettings', JSON.stringify(privacy));
  }, [privacy]);

  useEffect(() => {
    localStorage.setItem('appearanceSettings', JSON.stringify(appearance));
  }, [appearance]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Customize your Aura experience
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          <ProfileSettings profile={profile} setProfile={setProfile} />
          <NotificationSettingsComponent notifications={notifications} setNotifications={setNotifications} />
          <PrivacySettings privacy={privacy} setPrivacy={setPrivacy} />
          <AppearanceSettings appearance={appearance} setAppearance={setAppearance} />
          <AboutSection />
        </div>
      </div>
    </div>
  );
};

export default Settings;
