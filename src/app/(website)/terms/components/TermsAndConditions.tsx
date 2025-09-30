const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Terms and Conditions
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-gray max-w-none">
            <p>
              These Terms and Conditions govern your access to and use of our
              job platform. By accessing or using the site, you agree to be
              bound by these Terms.
            </p>

            <h2>1. Acceptance of Terms</h2>
            <p>
              By creating an account or using the platform, you confirm that you
              have read, understood, and agree to these Terms and our Privacy
              Policy.
            </p>

            <h2>2. Accounts and Eligibility</h2>
            <ul>
              <li>You must be at least 16 years old to use the platform.</li>
              <li>
                You are responsible for maintaining the confidentiality of your
                account.
              </li>
              <li>You agree to provide accurate and up-to-date information.</li>
            </ul>

            <h2>3. User Content</h2>
            <p>
              You retain ownership of content you upload (e.g., resumes, company
              logos). You grant us a non-exclusive, worldwide license to host
              and display such content for the purpose of providing the service.
              You represent that you have the rights to upload the content and
              that it does not infringe third-party rights.
            </p>

            <h2>4. Employer Obligations</h2>
            <ul>
              <li>
                Job postings must be lawful, accurate, and non-misleading.
              </li>
              <li>
                Employers must comply with applicable employment and
                anti-discrimination laws.
              </li>
              <li>
                No collection of sensitive data from applicants unless legally
                required and disclosed.
              </li>
            </ul>

            <h2>5. Prohibited Activities</h2>
            <ul>
              <li>Posting illegal, harmful, or fraudulent content.</li>
              <li>
                Scraping, reverse engineering, or attempting to bypass security
                measures.
              </li>
              <li>Impersonation or misrepresentation of affiliation.</li>
            </ul>

            <h2>6. Intellectual Property</h2>
            <p>
              The platform, trademarks, and content (excluding user content) are
              our property or that of our licensors and are protected by
              intellectual property laws.
            </p>

            <h2>7. Disclaimers</h2>
            <p>
              The platform is provided on an “as is” and “as available” basis.
              We do not warrant that the service will be uninterrupted, secure,
              or error-free, nor do we guarantee outcomes from job postings or
              applications.
            </p>

            <h2>8. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, we shall not be liable for
              any indirect, incidental, special, consequential, or punitive
              damages, or any loss of profits or revenues, whether incurred
              directly or indirectly.
            </p>

            <h2>9. Termination</h2>
            <p>
              We may suspend or terminate access to the platform if you violate
              these Terms or we suspect misuse. You may stop using the platform
              at any time.
            </p>

            <h2>10. Governing Law</h2>
            <p>
              These Terms are governed by the laws of your local jurisdiction,
              without regard to conflict of law principles.
            </p>

            <h2>11. Changes to These Terms</h2>
            <p>
              We may modify these Terms from time to time. Continued use after
              updates constitutes acceptance of the revised Terms.
            </p>

            <h2>12. Contact</h2>
            <p>
              For questions about these Terms, contact us at{" "}
              <a href="mailto:legal@example.com">legal@example.com</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
