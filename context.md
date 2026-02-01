# Vaulty — Zero-Knowledge Family Password & Document Manager

## 1. Purpose of This Document

This file provides authoritative project context for AI-assisted development.

It defines:

- Security guarantees
- Architecture decisions
- Technology choices
- Constraints and non-negotiables

Any AI working on this repository must follow this document.

---

## 2. Project Summary

Vaulty is a private, self-hosted, zero-knowledge Progressive Web App (PWA) designed to:

- Store passwords and login credentials (Bitwarden-level security)
- Securely store family documents (PDFs, images, scans)
- Manage basic family financial records
- Support biometric authentication (passkeys)
- Operate for a single family (3 users max)

This is not a public SaaS, has no signups, and is intended only for trusted family members.

---

## 3. Design Principles

1. **Zero-Knowledge First** — Server must never see plaintext secrets
2. **Biometric-First Authentication** — Passkeys instead of passwords
3. **Security > Convenience**
4. **Minimal Backend, Smart Client**
5. **Free-tier Infrastructure Only**
6. **Explicit, Auditable Crypto**

---

## 4. UI Reference (IMPORTANT)

A file named `code.html` is provided.

### Purpose of code.html

- UI layout reference
- Component hierarchy reference
- Interaction intent reference

### Rules

- `code.html` is not production code
- Rebuild UI as proper React components
- **Preserve:**
  - Navigation structure
  - Screens
  - Visual hierarchy
- **Replace** all mock logic with real state, crypto, and backend calls

---

## 5. Core Features

### 5.1 Authentication

- WebAuthn passkeys (mandatory)
- Platform authenticators only
- No password-based login
- Optional local PIN fallback
- Auto-lock after inactivity

### 5.2 Password Vault

Fields:

- Website name
- URL
- Username
- Encrypted password
- Notes

Behavior:

- Masked by default
- Reveal requires biometric confirmation
- Clipboard auto-clear (≤30s)

### 5.3 Documents Vault

- PDFs, images, scans
- Encrypted client-side before upload
- Stored as encrypted blobs

### 5.4 Family Organization

- Owner (first user)
- Invited family members
- Per-user encryption keys
- Shared items re-encrypted per recipient

---

## 6. Security Architecture

### 6.1 Zero-Knowledge Model

- All encryption/decryption happens client-side
- Backend stores ciphertext + metadata only
- Backend is considered untrusted

### 6.2 Key Hierarchy (Bitwarden-Inspired)

**MEK (Master Encryption Key)**

- Generated client-side
- Never stored unencrypted

**DEKs (Data Encryption Keys)**

- Used per vault item
- Wrapped by MEK

**Key Protection**

- MEK wrapped using WebAuthn-derived key
- Uses HKDF / PBKDF2 as appropriate

### 6.3 Algorithms

- AES-256-GCM (data encryption)
- HKDF / PBKDF2 (key derivation)
- Secure random IVs
- Authenticated encryption only

---

## 7. Bootstrap & Recovery

### 7.1 Bootstrap Mode

- App starts in bootstrap mode
- First registered passkey:
  - Becomes Owner
  - Initializes vault
- Bootstrap mode permanently disabled afterward

### 7.2 Recovery (Optional)

- One-time recovery key
- Displayed once
- Stored hashed
- Used only for ownership reset

---

## 8. Document Ownership Classification

Documents are auto-classified using local logic only.

**Inputs:**

- Filename
- OCR text (PDF/image)
- Keyword matching

**Owners:**

- Ridhim
- Ritvik
- Poonam
- Misc (fallback)

Users can override classification manually.

⚠️ **No cloud AI is allowed to process raw documents.**

---

## 9. Voice & AI Integration

### Security Rule

AI must never see secrets or decrypted data.

### Flow

1. Voice input captured locally
2. Transcription happens locally
3. AI receives intent only, e.g.:
   ```json
   {
   	"action": "update_password",
   	"service": "HDFC Bank"
   }
   ```
4. Encryption happens after intent resolution
5. AI acts as a command router, not a data processor

---

## 10. Platform & Tech Stack

### Frontend

- React (functional components)
- WebAuthn API
- Web Crypto API
- Tailwind / Material Design 3
- Service Worker (PWA)
- IndexedDB (encrypted cache only)

### Backend (Minimal & Untrusted)

- Supabase (recommended)
  - Postgres (metadata)
  - Storage buckets (encrypted blobs)
  - Row Level Security (RLS)

**Alternative:**

- Cloudflare D1 + R2

---

## 11. Offline Support

- Encrypted data cached locally
- Read-only when offline
- Biometric unlock required
- Writes disabled offline

---

## 12. Threat Model (High-Level)

**Protected Against:**

- Database breaches
- Backend compromise
- Insider access
- Credential phishing
- Network interception

**Out of Scope:**

- Compromised user devices
- Malicious browser extensions
- Physical coercion

---

## 13. Constraints & Non-Negotiables

- Free-tier services only
- No plaintext logging
- No analytics or trackers
- No server-side decryption
- No AI access to secrets
- No password-based login

---

## 14. Expected AI Deliverables

- Proper React app structure
- Secure WebAuthn implementation
- Client-side encryption utilities
- Database schema + access rules
- Clear comments on security-sensitive code
- Deployment instructions

---

## 15. Guiding Principle

> **If the database leaks, attackers learn nothing.**
>
> **Security is the product.**

