# Open-source reuse, round 2: VPN servers first, then the other products

Checked 2026-11-09 against each repo's license file on GitHub (not just GitHub's label). Stars and
last push date are shown so we pick projects that are alive. Same ground rules as
[oss-reuse.md](oss-reuse.md):

- ✅ **Permissive** (MIT, BSD, ISC, Apache-2.0): we can copy, change and ship it. Keep the license
  text and any NOTICE file in the product's `THIRD_PARTY_NOTICES.md`.
- ⚠️ **Partly permissive / weak copyleft** (MPL-2.0, or a repo with a separate enterprise
  folder): use only the permissive part, or use the package unchanged as a dependency. Changes to
  MPL files must be published.
- 🔧 **Run as a separate program only** (GPL): fine to install and run on our servers as its own
  process (we already do this with strongSwan and OpenVPN). Never copy its code into ours.
- 🚫 **Don't use** (AGPL, non-commercial, source-available, BUSL/FSL, no license).

---

## Part 1: VEIL VPN servers

What VEIL VPN runs today (from `InfinitumCorp/veil-vpn`): an HTTPS proxy node for the browser
extension, kernel WireGuard, strongSwan IKEv2 and OpenVPN on Ubuntu nodes, set up by
`node/provision.sh`, plus the control API as a Cloudflare Worker on Supabase. The gaps this list
fills: post-quantum keys, getting through networks that block VPNs, node-to-node backbone, DNS
privacy, monitoring, and admin access to nodes.

### 1. WireGuard engine and post-quantum

| Project | License | ★ / last push | What it gives VEIL VPN | Status |
|---|---|---|---|---|
| [rosenpass/rosenpass](https://github.com/rosenpass/rosenpass) | Apache-2.0 / MIT | 1.4k · 2026-11-09 | **Post-quantum key exchange for WireGuard.** Runs next to `wg0` and rotates a post-quantum preshared key every 2 minutes, so recorded traffic can't be decrypted later by a quantum computer. Matches ÆTHER's ML-KEM work. Top pick. | ✅ |
| [cloudflare/boringtun](https://github.com/cloudflare/boringtun) | BSD-3-Clause | 7.3k · 2026-06-29 | WireGuard in user space (Rust). For nodes where the kernel module isn't allowed (containers, some VPS hosts). | ✅ |
| [WireGuard/wireguard-go](https://github.com/WireGuard/wireguard-go) | MIT | 4.5k · 2026-10-24 | The official user-space WireGuard in Go. Same use as boringtun. | ✅ |
| [WireGuard/wgctrl-go](https://github.com/WireGuard/wgctrl-go) | MIT | 925 · 2024-12-31 | Manage WireGuard peers from code instead of shelling out to `wg`. Would make the node agent more reliable. | ✅ |
| [WireGuard/wireguard-android](https://github.com/WireGuard/wireguard-android) | Apache-2.0 | 1.7k · 2026-06-29 | Official Android tunnel library. Check it's the one the VEIL Android app uses; keep its notice. | ✅ |
| [WireGuard/wireguard-windows](https://github.com/WireGuard/wireguard-windows) / [wireguard-apple](https://github.com/WireGuard/wireguard-apple) | MIT | 2.9k / 1.4k | Base for a VEIL desktop app (Windows) and an iPhone/Mac app. | ✅ |
| [amnezia-vpn/amneziawg-go](https://github.com/amnezia-vpn/amneziawg-go) | MIT | 2.0k · 2026-09-20 | WireGuard with disguised packets, so deep packet inspection can't spot it. For countries that block plain WireGuard. | ✅ |

### 2. Getting through blocks (censorship resistance)

| Project | License | ★ / last push | Use | Status |
|---|---|---|---|---|
| [apernet/hysteria](https://github.com/apernet/hysteria) | MIT | 22.9k · 2026-11-09 | Fast VPN over QUIC that looks like normal HTTP/3 traffic and holds up on bad mobile networks. Strong candidate for a 5th VEIL protocol. | ✅ |
| [shadowsocks/shadowsocks-rust](https://github.com/shadowsocks/shadowsocks-rust) | MIT | 11.0k · 2026-11-08 | Shadowsocks server and client in Rust. Widely used where VPNs are blocked. | ✅ |
| [Jigsaw-Code/outline-ss-server](https://github.com/Jigsaw-Code/outline-ss-server) / [outline-server](https://github.com/Jigsaw-Code/outline-server) | Apache-2.0 | 0.8k / 6.3k | Google Jigsaw's Shadowsocks server with per-user access keys and a management API. A tested model for issuing keys per session, like our control API does. | ✅ |
| [v2fly/v2ray-core](https://github.com/v2fly/v2ray-core) | MIT | 34.8k · 2026-11-06 | VMess / VLESS / WebSocket / gRPC transports with TLS camouflage. | ✅ |
| [XTLS/Xray-core](https://github.com/XTLS/Xray-core) | MPL-2.0 | 42.8k · 2026-11-09 | REALITY protocol: traffic looks like a real visit to a well-known website. Use the binary unchanged. | ⚠️ |
| [erebe/wstunnel](https://github.com/erebe/wstunnel) | BSD-3-Clause | 7.2k · 2026-10-19 | Carries WireGuard inside WebSocket/HTTPS on port 443, for networks that only allow web traffic. Easy add-on to existing nodes. | ✅ |
| [wangyu-/udp2raw](https://github.com/wangyu-/udp2raw) | MIT | 8.6k · 2025-10-12 | Makes WireGuard's UDP look like TCP, for networks that block or throttle UDP. | ✅ |
| [go-gost/gost](https://github.com/go-gost/gost) | MIT | 7.8k · 2026-11-02 | Tunnel and proxy toolkit (chains, many transports). | ✅ |
| [Snawoot/dumbproxy](https://github.com/Snawoot/dumbproxy) | MIT | 950 · 2026-10-22 | Small authenticated HTTPS proxy, a reference to compare with our extension's proxy node. | ✅ |

### 3. Node backbone, mesh and NAT traversal

| Project | License | ★ / last push | Use | Status |
|---|---|---|---|---|
| [juanfont/headscale](https://github.com/juanfont/headscale) | BSD-3-Clause | 45.5k · 2026-11-09 | Self-hosted control server for Tailscale clients. Gives private device-to-device networks, a possible "VEIL Mesh" feature. | ✅ |
| [tailscale/tailscale](https://github.com/tailscale/tailscale) | BSD-3-Clause | 38.8k · 2026-11-08 | Includes `derper`, a relay server that connects users behind strict NAT, plus NAT-traversal code. Don't use the Tailscale name. | ✅ |
| [slackhq/nebula](https://github.com/slackhq/nebula) | MIT | 18.5k · 2026-11-06 | Encrypted overlay network with its own certificates. Good private backbone between VEIL nodes and the admin network. | ✅ |
| [firezone/firezone](https://github.com/firezone/firezone) | Apache-2.0 | 9.2k · 2026-11-09 | WireGuard gateway with access policies; its Rust `connlib` is reusable. Model for a business VEIL offering. | ✅ |
| [tonarino/innernet](https://github.com/tonarino/innernet) | MIT | 5.6k · 2026-10-22 | WireGuard private network with a small server, CIDR-based groups. | ✅ |
| [netbirdio/netbird](https://github.com/netbirdio/netbird) | BSD-3 (client) + **AGPL** (`management/`, `signal/`, `relay/`, `combined/`) | 30.8k | Client code only. Don't touch the server folders. | ⚠️ |
| [fatedier/frp](https://github.com/fatedier/frp) / [rathole-org/rathole](https://github.com/rathole-org/rathole) | Apache-2.0 | 110k / 14.4k | Reverse tunnels: reach nodes behind NAT without opening ports. | ✅ |
| [openziti/ziti](https://github.com/openziti/ziti) | Apache-2.0 | 4.5k · 2026-11-07 | Zero-trust overlay. Good for locking down node admin and the agent ports. | ✅ |
| [cloudflare/cloudflared](https://github.com/cloudflare/cloudflared) | Apache-2.0 | 16.5k · 2026-11-04 | Cloudflare Tunnel: reach node admin pages through our Cloudflare account and Access, no open ports. Fits our stack directly. | ✅ |
| [quic-go/quic-go](https://github.com/quic-go/quic-go) / [cloudflare/quiche](https://github.com/cloudflare/quiche) | MIT / BSD-2-Clause | 11.8k / 12.9k | QUIC libraries for a future MASQUE (HTTP/3 VPN) mode, the approach behind Cloudflare WARP and Apple Private Relay. | ✅ |
| [xjasonlyu/tun2socks](https://github.com/xjasonlyu/tun2socks) / [tun2proxy/tun2proxy](https://github.com/tun2proxy/tun2proxy) | MIT | 5.6k / 1.5k | Send all of a phone's or PC's traffic through the proxy protocols above. Needed if the apps add hysteria or Shadowsocks. | ✅ |

### 4. DNS privacy and blocking

| Project | License | Use | Status |
|---|---|---|---|
| [NLnetLabs/unbound](https://github.com/NLnetLabs/unbound) | BSD-3-Clause | Resolver on each node, so DNS never leaves the VPN and nothing is logged. | ✅ |
| [0xERR0R/blocky](https://github.com/0xERR0R/blocky) | Apache-2.0 | DNS ad, tracker and malware blocking per client group: a "VEIL Shield" toggle. | ✅ |
| [DNSCrypt/dnscrypt-proxy](https://github.com/DNSCrypt/dnscrypt-proxy) | ISC | Encrypted DNS (DoH, DNSCrypt, anonymized relays). | ✅ |
| [coredns/coredns](https://github.com/coredns/coredns) | Apache-2.0 | Programmable DNS server if we need custom rules. | ✅ |
| AdGuardHome (GPL-3.0), Pi-hole (EUPL) | Copyleft | Could run as separate programs, but Blocky does the same and is permissive. | 🔧 |

### 5. Monitoring

| Project | License | Use | Status |
|---|---|---|---|
| [prometheus/node_exporter](https://github.com/prometheus/node_exporter) + [prometheus/prometheus](https://github.com/prometheus/prometheus) | Apache-2.0 | Node health, bandwidth, load, for picking the least-busy server in `/v1/servers`. | ✅ |
| [MindFlavor/prometheus_wireguard_exporter](https://github.com/MindFlavor/prometheus_wireguard_exporter) | MIT | Peer counts and traffic per WireGuard interface. Last update 2023, but small and stable. | ✅ |
| [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) | Apache-2.0 | Ship metrics to one place. **Never collect per-user traffic or IPs: VEIL is no-log.** | ✅ |
| Grafana (AGPL-3.0) | Copyleft | Use Prometheus's own UI or a hosted dashboard instead. | 🚫 |

### Don't use for VEIL VPN

| Project | Why |
|---|---|
| wg-easy, trailofbits/algo, Defguard, Octelium | AGPL-3.0 |
| sing-box, TUIC, Mullvad app, NordVPN Linux, libtelio, Psiphon, Lantern | GPL-3.0 (don't copy; at most run as a separate program) |
| Pritunl | Non-commercial license |
| ZeroTier | MPL plus a non-free (source-available) folder |
| mullvad/boringtun | MPL-2.0 fork; use Cloudflare's BSD original instead |
| ngoduykhanh/wireguard-ui | MIT but unmaintained since 2024: reference only |

### Recommended order for VEIL VPN

1. **Rosenpass** on every WireGuard node: post-quantum protection, small change to `provision.sh`.
2. **Unbound + Blocky** on each node: private DNS plus an optional blocking toggle.
3. **wstunnel**, then **hysteria**: work on networks that block VPNs.
4. **cloudflared** for node admin and agent ports behind Cloudflare Access; **node_exporter** for load-based server choice.
5. Later: **Nebula** backbone between nodes; **Headscale + derper** for a mesh feature; a MASQUE mode on quic-go.

---

## Part 2: Other products

| Project | License | ★ | Use | Product | Status |
|---|---|---|---|---|---|
| [openmls/openmls](https://github.com/openmls/openmls) | MIT | 1.1k | Messaging Layer Security (RFC 9420): end-to-end encrypted group chats | ÆTHER, FABRIC | ✅ |
| [matrix-org/vodozemac](https://github.com/matrix-org/vodozemac) | Apache-2.0 | 413 | Audited Olm/Megolm double-ratchet encryption in Rust | ÆTHER, FABRIC | ✅ |
| [libp2p/rust-libp2p](https://github.com/libp2p/rust-libp2p) | MIT | 5.6k | Peer-to-peer networking, NAT hole-punching, relays | ÆTHER, FABRIC | ✅ |
| [FiloSottile/age](https://github.com/FiloSottile/age) | BSD-3-Clause | 24.3k | Simple file encryption | Cumulus, ÆTHER exports | ✅ |
| [jedisct1/libsodium](https://github.com/jedisct1/libsodium) | ISC | 14.0k | Standard crypto library | All | ✅ |
| [smallstep/certificates](https://github.com/smallstep/certificates) | Apache-2.0 | 9.1k | Private certificate authority (ACME, short-lived certs) | VEIL VPN nodes, ÆTHER, internal mTLS | ✅ |
| [openbao/openbao](https://github.com/openbao/openbao) | MPL-2.0 | 8.9k | Open fork of Vault for secrets (HashiCorp Vault itself is now BUSL: 🚫) | Internal | ⚠️ |
| [seaweedfs/seaweedfs](https://github.com/seaweedfs/seaweedfs) | Apache-2.0 | 36.0k | S3-compatible object storage you can self-host. MinIO and Garage are AGPL: 🚫 | Cumulus://Cloud | ✅ |
| [rclone/rclone](https://github.com/rclone/rclone) | MIT | 60.9k | Sync and mount for 70+ storage providers; import into Cumulus Drive | Cumulus | ✅ |
| [restic/restic](https://github.com/restic/restic) | BSD-2-Clause | 37.1k | Encrypted, deduplicated backups | Cumulus | ✅ |
| [tus/tusd](https://github.com/tus/tusd) | MIT | 3.9k | Resumable uploads (Supabase Storage supports the tus protocol) | Cumulus | ✅ |
| [ory/kratos](https://github.com/ory/kratos) / [keycloak/keycloak](https://github.com/keycloak/keycloak) | Apache-2.0 | 14.0k / 37.8k | Login and identity if we outgrow Supabase Auth (SSO/SAML for business customers). Zitadel is AGPL: 🚫; Logto is MPL: ⚠️ | All | ✅ |
| [wevm/viem](https://github.com/wevm/viem) / [ethers-io/ethers.js](https://github.com/ethers-io/ethers.js) | MIT | 3.6k / 8.7k | Wallet and chain libraries. Reown AppKit has its own community license: read before use | FIRM Wallet, $VEIL payouts | ✅ |
| [umami-software/umami](https://github.com/umami-software/umami) | MIT | 40.0k | Cookie-free, privacy-friendly site analytics. Plausible is AGPL: 🚫 | All sites | ✅ |
| [PostHog/posthog](https://github.com/PostHog/posthog) | MIT outside `ee/` | 40.7k | Product analytics, feature flags | Apps | ⚠️ |
| [meilisearch/meilisearch](https://github.com/meilisearch/meilisearch) | MIT outside the EE parts (BUSL) | 59.8k | Fast search. Typesense is GPL: 🔧 | NEXUS, Cumulus, SCALVS.ai | ⚠️ |
| [brave/adblock-rust](https://github.com/brave/adblock-rust) | MPL-2.0 | 2.9k | Brave's ad-block engine (fast filter-list matching). Use unchanged | VEIL Browser | ⚠️ |
| [livekit/livekit](https://github.com/livekit/livekit) / [jitsi/jitsi-meet](https://github.com/jitsi/jitsi-meet) | Apache-2.0 | 22.1k / 30.2k | Voice and video calls (WebRTC SFU) | ÆTHER calls, E(O)N, METATRON¹⁰⁰ | ✅ |
| [pion/webrtc](https://github.com/pion/webrtc) | MIT | 16.9k | WebRTC in Go | ÆTHER, E(O)N | ✅ |
| [coturn/coturn](https://github.com/coturn/coturn) | BSD-3-Clause | 14.5k | TURN relay so calls work behind NAT | ÆTHER, FABRIC | ✅ |
| [nats-io/nats-server](https://github.com/nats-io/nats-server) | Apache-2.0 | 21.0k | Fast messaging between services | Cumulus, FABRIC, ODIN° | ✅ |
| [ollama/ollama](https://github.com/ollama/ollama) / [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | MIT | 186k / 134k | Run open models locally or air-gapped | SCALVS.ai, ODIN°, #THRONE | ✅ |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | Apache-2.0 | 96.6k | High-throughput model serving | Cumulus://Cloud | ✅ |
| [BerriAI/litellm](https://github.com/BerriAI/litellm) | MIT outside `enterprise/` | 63.0k | One API in front of many model providers | :\ARCHITECT\, SCALVS.ai | ⚠️ |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | MIT | 135k | Whiteboard component. tldraw has its own license: 🚫 | METATRON¹⁰⁰, :\ARCHITECT\ | ✅ |
| [resend/react-email](https://github.com/resend/react-email) | MIT | 19.9k | Build transactional emails in React | All | ✅ |
| [novuhq/novu](https://github.com/novuhq/novu) | MIT outside `enterprise/` | 40.3k | Notifications (email, SMS, push, in-app) | All | ⚠️ |
| Don't use | — | — | libsignal (AGPL), Vaultwarden (AGPL), Bitwarden server (custom), Grafana / OpenObserve (AGPL), Sentry (FSL), HashiCorp Vault (BUSL), MinIO / Garage (AGPL), Zitadel (AGPL), tldraw (custom) | — | 🚫 |
