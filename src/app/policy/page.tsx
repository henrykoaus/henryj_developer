
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Software Development Policy - Henry J',
  description: 'The software development policy for services provided by Henry Jung.',
};

export default function PolicyPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <article className="prose prose-lg dark:prose-invert max-w-4xl mx-auto bg-card p-8 rounded-xl shadow-xl">
          <h1 className="text-3xl font-bold text-primary mb-4">Software Development Policy</h1>
          <p className="text-sm text-muted-foreground">
            Last updated: December 21, 2025<br />
            Developer: Henry Jung<br />
            Website: <a href="https://technomad.online/" className="text-accent hover:underline">https://technomad.online/</a><br />
            Contact: <a href="mailto:henrykor210@gmail.com" className="text-accent hover:underline">henrykor210@gmail.com</a>
          </p>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">1. Overview</h2>
            <p>This website showcases software development projects and services provided by Henry Jung, including but not limited to web applications, mobile applications, automation tools, and related technical solutions.</p>
            <p>By engaging with this website or requesting development services, you acknowledge and agree to the terms outlined in this policy.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">2. Scope of Services</h2>
            <p>Services offered may include:</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>Web application development</li>
              <li>Mobile application development</li>
              <li>UI/UX implementation</li>
              <li>API integration</li>
              <li>Automation and tooling</li>
              <li>Maintenance, optimisation, and support</li>
            </ul>
            <p>The exact scope, timeline, and deliverables for any project will be agreed upon separately in writing.</p>
          </section>
          
          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">3. Project Deliverables & Responsibility</h2>
            <p>All software is developed according to the agreed project requirements and best practices at the time of delivery.</p>
            <p>Unless explicitly stated otherwise:</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>The developer is not responsible for third-party service outages, API changes, hosting failures, or platform policy changes (e.g. App Store or Google Play rules).</li>
              <li>Ongoing maintenance, updates, and support are not included unless agreed upon separately.</li>
            </ul>
          </section>
          
          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">4. Intellectual Property</h2>
            <p>Unless otherwise agreed in writing:</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>Custom code created for a client project becomes the client’s property upon full payment.</li>
              <li>The developer retains the right to display completed work in a portfolio for showcase purposes.</li>
              <li>Third-party libraries, frameworks, or services remain subject to their respective licenses.</li>
            </ul>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">5. Data & Privacy</h2>
            <p>Any data access or handling during development is limited to what is required to complete the project.</p>
            <p>The developer:</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>Does not claim ownership of client data</li>
              <li>Does not store or reuse client data beyond project requirements</li>
              <li>Respects confidentiality and privacy at all times</li>
            </ul>
            <p>Clients are responsible for ensuring their own compliance with data protection laws (e.g. GDPR, privacy policies, terms of service) unless otherwise agreed.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">6. Limitation of Liability</h2>
            <p>Software is provided “as is” unless otherwise stated.</p>
            <p>To the maximum extent permitted by law:</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>The developer is not liable for indirect, incidental, or consequential damages</li>
              <li>The developer does not guarantee uninterrupted or error-free operation after delivery</li>
              <li>Responsibility for deployment, hosting, and long-term usage rests with the client</li>
            </ul>
          </section>
          
          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">7. Third-Party Services</h2>
            <p>Projects may involve third-party tools, platforms, or services such as:</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li>Hosting providers</li>
              <li>Cloud services</li>
              <li>APIs</li>
              <li>App marketplaces</li>
            </ul>
            <p>The developer is not responsible for changes, pricing, downtime, or policy updates made by third-party providers.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">8. Changes to This Policy</h2>
            <p>This policy may be updated from time to time to reflect changes in services or legal requirements. Updates will be posted on this page with a revised date.</p>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">9. Project Policies</h2>
            <p>Find the privacy policies for individual projects below:</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              <li><Link href="/policy/me-before-you" className="text-accent hover:underline">Me Before You</Link></li>
            </ul>
          </section>

          <hr className="my-6 border-border" />

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-primary">10. Contact</h2>
            <p>For questions regarding this policy or development services, please contact:</p>
            <p>
              Email: <a href="mailto:henrykor210@gmail.com" className="text-accent hover:underline">henrykor210@gmail.com</a>
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
