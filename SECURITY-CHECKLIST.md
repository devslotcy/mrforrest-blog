# Security Checklist — MUST COMPLETE BEFORE PRODUCTION

## 🚨 CRITICAL — DO NOT SKIP

### 1. Change Admin Credentials

**Current status**: ❌ INSECURE (using defaults)

**Action required**:

```bash
# 1. Generate a strong secret
openssl rand -base64 32

# 2. Update production .env with:
# - New NEXTAUTH_SECRET (from above)
# - New ADMIN_PASSWORD (use password manager)
# - Real ADMIN_EMAIL (your actual email)

# 3. Delete data/auth/admin.json
rm data/auth/admin.json

# 4. Reinitialize admin user with new credentials
npm run setup-admin

# 5. Verify old password no longer works
# Try logging in with: admin@mhforrest.com / changeme
# Should FAIL

# 6. Verify new password works
# Login with your new credentials
# Should SUCCEED
```

### 2. Environment Variables

**Production .env checklist**:

- [ ] `NEXTAUTH_SECRET` — 32+ character random string (NOT the placeholder)
- [ ] `NEXTAUTH_URL` — Set to `https://mhforrest.com`
- [ ] `ADMIN_EMAIL` — Real email address
- [ ] `ADMIN_PASSWORD` — Strong password (16+ chars, mixed case, numbers, symbols)
- [ ] `NEXT_PUBLIC_SITE_URL` — Set to `https://mhforrest.com`
- [ ] `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Add after verifying in Search Console

### 3. Verify .gitignore

Ensure sensitive files are NOT committed:

```bash
# Check .gitignore includes:
.env.local
.env.production
data/auth/admin.json
```

**Verify**:

```bash
git status
# data/auth/admin.json should NOT appear in changes
```

### 4. HTTPS Enforcement

**Deployment platform checklist**:

- [ ] HTTPS enabled (Vercel does this by default)
- [ ] HTTP → HTTPS redirect active
- [ ] HSTS header configured (optional but recommended)

### 5. Rate Limiting (Optional but Recommended)

Consider adding rate limiting to `/api/auth/[...nextauth]`:

- Use Vercel rate limiting
- Or add middleware with rate limit logic
- Prevents brute force attacks on login

## ✅ Verification Steps

After completing checklist:

1. **Test old credentials fail**:
   - Try logging in with `admin@mhforrest.com` / `changeme`
   - Should see "Invalid credentials" or similar error

2. **Test new credentials work**:
   - Login with your new admin email and password
   - Should successfully access `/admin/thinking`

3. **Check environment**:
   ```bash
   # Should output your new values, NOT defaults
   echo $NEXTAUTH_SECRET
   echo $ADMIN_EMAIL
   ```

4. **Verify HTTPS**:
   - Visit http://mhforrest.com (should redirect to https://)
   - Check browser lock icon shows secure connection

## 🔒 Post-Launch Security

**Monthly**:
- Review admin access logs (if available)
- Update dependencies: `npm audit`

**Quarterly**:
- Rotate NEXTAUTH_SECRET
- Consider changing admin password

**Immediately if**:
- You suspect credentials are compromised
- Dependencies report critical vulnerabilities

## 📧 Emergency Contact

If site is compromised:

1. Change admin password immediately
2. Rotate NEXTAUTH_SECRET
3. Check `/data` for unauthorized modifications
4. Review git history for suspicious commits

---

**DO NOT deploy to production until all items in "CRITICAL" section are complete.**
