export default function DocumentViewer() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-2 text-sm font-medium">Document: docs/auth/sso-okta.md</div>
      <div className="prose prose-sm max-w-none dark:prose-invert">
        <p>Enable SAML SSO for Okta under <code>Admin → Authentication → SSO</code>. Upload the IdP metadata XML to complete configuration.</p>
        <p className="rounded-md bg-emerald-50 p-2 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200">
          Highlighted match: “Upload the IdP metadata XML”
        </p>
        <p>Supported plans: Business and Enterprise. Contact support for SCIM provisioning.</p>
      </div>
    </div>
  )
}
