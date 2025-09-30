import React from "react";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-gray max-w-none">
            <p>
              Your privacy is important to us. This Privacy Policy explains how
              we collect, use, disclose, and safeguard your information when you
              use our job platform.
            </p>

            <h2>Information We Collect</h2>
            <ul>
              <li>Account data: name, email, role (job seeker or employer).</li>
              <li>
                Profile data: contact details, address, bio, profile image.
              </li>
              <li>
                Application data: resumes, cover letters, job application
                history.
              </li>
              <li>
                Company data (employers): company name, logo, website, address.
              </li>
              <li>
                Usage data: device information, pages visited, interactions.
              </li>
            </ul>

            <h2>How We Use Your Information</h2>
            <ul>
              <li>Provide and improve our services and user experience.</li>
              <li>Process job applications and employer postings.</li>
              <li>
                Communicate important updates, support, and security alerts.
              </li>
              <li>Personalize content such as job recommendations.</li>
              <li>
                Maintain security, prevent fraud, and comply with legal
                obligations.
              </li>
            </ul>

            <h2>Sharing of Information</h2>
            <p>
              We do not sell your personal information. We may share data with
              trusted service providers (e.g., hosting, cloud storage,
              analytics) under strict agreements, and with employers/job seekers
              as required to facilitate the core platform functionality.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain your information only as long as necessary to provide
              our services, comply with legal obligations, resolve disputes, and
              enforce agreements.
            </p>

            <h2>Your Rights</h2>
            <ul>
              <li>Access, update, or delete your profile data.</li>
              <li>Download your resumes and application history.</li>
              <li>Withdraw consent where processing is based on consent.</li>
              <li>
                Object to or restrict certain processing where applicable.
              </li>
            </ul>

            <h2>Security</h2>
            <p>
              We implement reasonable technical and organizational measures to
              protect your information; however, no method of transmission or
              storage is 100% secure.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              Our site may contain links to third-party websites. We are not
              responsible for their content or privacy practices. Please review
              their policies.
            </p>

            <h2>Children&apos;s Privacy</h2>
            <p>
              Our services are not intended for children under 16. We do not
              knowingly collect personal information from children.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will post
              the updated version and revise the “Last updated” date above.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data
              practices, please contact us at{" "}
              <a href="mailto:support@example.com">support@example.com</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
