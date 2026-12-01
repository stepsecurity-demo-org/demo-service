> **Dummy repository for internal demo and testing only. Not a real service.**
> The lockfile deliberately pins known-compromised npm versions (axios@1.14.1, chalk@5.6.1, @ctrl/tinycolor@4.1.1). They are never installed: the CI workflow shows StepSecurity Secure Registry refusing them. Do not run `npm install` / `npm ci` here outside that workflow.

# demo-service

Placeholder service used to demonstrate StepSecurity Harden-Runner and Secure Registry in GitHub Actions.

- `.github/workflows/ci.yml`: runs `npm ci --ignore-scripts` through Secure Registry and asserts each pinned compromised package is blocked, then does a DNS-only lookup of a known malicious domain to show the Harden-Runner global block list.
