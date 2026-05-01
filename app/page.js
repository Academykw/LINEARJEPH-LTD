export default function PrivacyPolicy() {
  return (
    <main style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      maxWidth: "800px",
      margin: "0 auto",
      padding: "40px 24px",
      color: "#1a1a1a",
      lineHeight: "1.8",
    }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "4px" }}>
        Privacy Policy
      </h1>
      <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "32px" }}>
        Last updated: 1 May 2026
      </p>

      <p>
        This Privacy Policy applies to all mobile applications developed and published by{" "}
        <strong>LINEARJEPH LTD</strong> ("we", "us", or "our") and available on the
        Google Play Store. By using any of our apps, you agree to the terms described
        in this policy.
      </p>

      <h2 style={h2}>1. About Us</h2>
      <p>
        <strong>LINEARJEPH LTD</strong> is the developer and publisher of all applications
        listed under our Google Play developer account. This Privacy Policy governs all
        apps published by <strong>LINEARJEPH LTD</strong>, regardless of the app's
        specific name or category.
      </p>

      <h2 style={h2}>2. Information We Do Not Collect</h2>
      <p>
        <strong>LINEARJEPH LTD</strong> does not collect, store, transmit, or share any
        personal information through any of our applications. This includes but is not
        limited to:
      </p>
      <ul style={{ paddingLeft: "24px" }}>
        {[
          "Name, email address, or account credentials",
          "Device identifiers or hardware information",
          "Location data",
          "Usage statistics or analytics sent to us",
          "Crash reports or diagnostics",
          "Payment or financial information",
          "Any content entered or created within the app",
        ].map((item) => (
          <li key={item} style={{ marginBottom: "6px" }}>{item}</li>
        ))}
      </ul>
      <p>
        Everything you do within any <strong>LINEARJEPH LTD</strong> application stays
        entirely on your own device. We have no servers receiving your data and no
        databases storing it.
      </p>

      <h2 style={h2}>3. Third-Party Services</h2>
      <p>
        Our applications do not integrate any third-party advertising, analytics, or
        tracking SDKs that collect personal data on behalf of <strong>LINEARJEPH LTD</strong>.
        If any third-party libraries are used for core functionality, they operate locally
        on your device without transmitting personal data to external servers.
      </p>

      <h2 style={h2}>4. Children's Privacy</h2>
      <p>
        All applications published by <strong>LINEARJEPH LTD</strong> are designed to be
        safe for all ages. Because we do not collect any personal information from any user,
        children are equally protected. We do not knowingly collect data from children or adults.
      </p>

      <h2 style={h2}>5. Data Security</h2>
      <p>
        Since <strong>LINEARJEPH LTD</strong> does not collect or transmit any user data
        through our applications, there is no data at risk of breach or unauthorised access
        on our end. All app data remains local to your device.
      </p>

      <h2 style={h2}>6. Changes to This Policy</h2>
      <p>
        <strong>LINEARJEPH LTD</strong> may update this Privacy Policy from time to time.
        When we make material changes, we will notify users via a prominent notice within
        the relevant app or through the Google Play Store listing. Your continued use of
        any of our apps after changes take effect constitutes acceptance of the updated policy.
      </p>

      <h2 style={h2}>7. Contact Us</h2>
      <p>
        If you have any questions or concerns about this Privacy Policy or any application
        published by <strong>LINEARJEPH LTD</strong>, please contact us at:
      </p>
      <p>
         <a href="mailto:ezichimercy174@gmail.com" style={{ color: "#1a56db" }}>
          ezichimercy174@gmail.com
        </a>
      </p>

      <hr style={{ margin: "40px 0", border: "none", borderTop: "1px solid #ddd" }} />
      <p style={{ color: "#888", fontSize: "0.85rem", textAlign: "center" }}>
        © 2026 LINEARJEPH LTD. All rights reserved. · Privacy Policy
      </p>
    </main>
  );
}

const h2 = {
  fontSize: "1.2rem",
  fontWeight: "700",
  marginTop: "36px",
  marginBottom: "8px",
  borderBottom: "2px solid #1a56db",
  paddingBottom: "4px",
};
