
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Me Before You - Privacy Policy',
  description: 'Privacy Policy for the Me Before You mobile application.',
};

export default function MeBeforeYouPolicyPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <article className="prose prose-lg dark:prose-invert max-w-4xl mx-auto bg-card p-8 rounded-xl shadow-xl">
          <h1 className="text-3xl font-bold text-primary mb-4">Me Before You - Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">
            Last updated: December 21, 2025<br />
            App name: Me Before Water<br />
            Developer: Henry Jung<br />
            Contact: <a href="mailto:henrykor210@gmail.com" className="text-accent hover:underline">henrykor210@gmail.com</a>
          </p>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">1. Introduction</h2>
            <p>Me Before Water ("we", "our", or "us") respects your privacy. This Privacy Policy explains how information is handled when you use the Me Before Water mobile application (the "App").</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">2. Information We Collect</h2>
            <p>We do not collect, store, or share any personally identifiable information, including but not limited to name, email address, phone number, or location data. You can use the App without creating an account.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">3. Local App Data</h2>
            <p>The App stores water intake records, hydration goals, and user preferences locally on your device only. This data is not transmitted to any server and is not shared with any third party.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">4. Notifications</h2>
            <p>The App uses local notifications to remind users to drink water. Notification data is generated and processed entirely on your device. You may disable notifications at any time through the App or device settings.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">5. Third-Party Services</h2>
            <p>Me Before Water does not use third-party analytics, advertising services, or cloud storage at this time.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">6. Data Security</h2>
            <p>All data remains stored locally on your device. We do not have access to your data and cannot view, modify, or delete it. Data security depends on your device’s operating system protections.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">7. Children’s Privacy</h2>
            <p>Me Before Water does not knowingly collect any personal information from children under the age of 13.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">8. Your Rights</h2>
            <p>You have full control over your data. You may clear all App data at any time through your device settings or by uninstalling the App.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">9. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">10. Contact Us</h2>
            <p>If you have any questions or concerns regarding this Privacy Policy, please contact us at <a href="mailto:henrykor210@gmail.com" className="text-accent hover:underline">henrykor210@gmail.com</a>.</p>
          </section>
        </article>
      </div>
    </div>
  );
}
