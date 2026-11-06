# Glacier App review: what Infinitum can use

Reviewed 2026-11-06 from the public site https://www.theglacierapp.com.

## What Glacier is

A consumer phone-security app from a US company founded by former intelligence professionals, promoted with Shawn Ryan. It has one app and one subscription:

| Feature | What it does |
|---|---|
| Device integrity checks | Detects a jailbroken or rooted phone, active hacking tools, someone monitoring the app, and emulated or fake environments |
| Threat detection | Continuous filtering of malware, phishing and malicious content |
| VPN + DNS protection | Encrypts the connection and blocks trackers, ad networks and data-collection services |
| Private calling | Burner numbers that hide your real number |
| Real-time alerts | Confirms when you're securely connected, with clear recommendations when something is wrong |
| Privacy by default | Data stays on the device, and the company can't see messages, apps or contacts |

Pricing: $14.99/mo for the app. Each burner number is an add-on that gets cheaper per number in bundles (1, 2 or 5). There's an annual discount.

## What we can't take

There's **no public repository**. The site is built with Webflow and the app is closed-source, so there's no code to clone or reuse. Their site design, copy, animations, logo and the Shawn Ryan endorsement are theirs: don't copy them. What we take are **feature and packaging ideas**, which are common across the security-app category. All implementation is our own.

## Where each idea goes

| Idea | Infinitum product | What to build |
|---|---|---|
| VPN + DNS tracker and ad blocking | `VEIL</>` (VPN and browser) | A DNS blocklist layer (trackers, ad networks, data brokers) on by default, with a per-network "secured" indicator |
| "You're protected" status and alerts | `VEIL</>`, `METATRON¹⁰⁰` | One clear protection status, plus alerts when a connection is unsafe, each with a one-tap fix |
| Burner numbers and private calling | `FABRIC` and `ÆTHER` | Disposable numbers sold as add-ons, with bundle pricing per number. FABRIC uses them for calls, texts and data. ÆTHER issues them over its mesh so teams in the field can call without exposing their real numbers. |
| Device integrity checks | `E(O)N`, `METATRON¹⁰⁰` | Root/jailbreak, debugger/hooking, and emulator detection, shown as a device-health score |
| Privacy by default | All consumer products | Keep processing on the device, and state plainly what we can't see |
| One subscription with add-ons | Site and pricing | Base plan plus add-on bundles, an annual discount, and "cancel anytime" stated clearly |
| A security whitepaper | Site | A public whitepaper for each security product, to back up the claims |

## Status

The ideas were sent to the sessions that own each product (VEIL VPN, FABRIC, ÆTHER, E(O)N, Infinitum Site Build) to build in their own code.
