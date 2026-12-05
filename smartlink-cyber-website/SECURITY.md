# Security notes: Smartlink Cyber & Photostudio website

## What protects the site today (GitHub Pages)

- A **Content Security Policy** is set by `<meta http-equiv>` in `index.html` and `404.html`. Scripts and styles load only from this site. If you edit `index.html`:
  - Do **not** add inline `<script>` blocks, `onclick=""` or `style=""` attributes; the CSP will block them. Put code in `assets/js/main.js` and styles in `assets/css/styles.css`.
  - The single allowed inline script (`document.documentElement.classList.add('js');`) is pinned by its SHA-256 hash. If you change it, regenerate the hash:
    `printf "%s" "<script text>" | openssl dgst -sha256 -binary | base64`
  - Adding an external service (for example a Google Maps embed or Formspree) means adding its domain to the right directive. For example, a map iframe needs `frame-src https://www.google.com`.
- **No secrets** belong in this repository. Everything in it is public.
- The enquiry form **stores and sends nothing by itself**. It only opens WhatsApp or email with a pre-written message that the visitor sends.
- The site uses no cookies, local storage, analytics or third-party scripts.

## What GitHub Pages cannot do

GitHub Pages does not allow custom response headers. The following therefore need another host or a CDN:

| Header | Purpose |
|---|---|
| `Content-Security-Policy` with `frame-ancestors 'none'` / `X-Frame-Options: DENY` | Stops other sites from framing this page (clickjacking) |
| `Strict-Transport-Security` | Forces HTTPS. `github.io` is already HSTS-preloaded; you need this yourself on a custom domain. |
| `Permissions-Policy` | Turns off camera, microphone, location and similar features |
| `X-Content-Type-Options: nosniff` | Stops browsers from guessing file types |
| `Cross-Origin-Opener-Policy` | Isolates the browsing context |

### Ready-made `_headers` file for Netlify or Cloudflare Pages

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-/x7W7R75k8Roq0WaVRQX9blP4OufE5xbAdzklGxsgpw='; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none'; manifest-src 'self'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
```

## Customer safety policy

The website must never ask for customers' KRA iTax, eCitizen, HELB, M-Pesa or banking passwords or PINs. The form blocks messages that appear to contain one.

## Reporting a problem

Email ngejosphat@gmail.com with details.
