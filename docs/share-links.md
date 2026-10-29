# Share links and Android App Links

Kova share links are ordinary `https://` links that can also open the Android
app. The web side is implemented in this repo; the Flutter side still needs a
small follow-up (documented below).

## URL contract

All share links use the `www` host and this shape:

```
https://www.kovadml.com/share/<kind>/<id>
```

| Kind       | Example                                            | Opens in the app at |
| ---------- | -------------------------------------------------- | ------------------- |
| `property` | `https://www.kovadml.com/share/property/019ab…`    | `/property/:id`     |
| `product`  | `https://www.kovadml.com/share/product/019ab…`     | `/product/:id`      |
| `agent`    | `https://www.kovadml.com/share/agent/019ab…`       | `/agent/:id`        |
| `seller`   | `https://www.kovadml.com/share/seller/019ab…`      | `/seller/:id`       |
| `showroom` | `https://www.kovadml.com/share/showroom/019ab…`    | `/agent/:id` or `/seller/:id` after role lookup |
| `invite`   | `https://www.kovadml.com/share/invite/019ab…`      | `/explore` for now  |

Use `www.kovadml.com`, **not** the apex `kovadml.com`. Android matches the host
exactly, and the app's intent filter is scoped to `www.kovadml.com`.

The shared links are built in Dart, not on the web. The source of truth in this
repo is `lib/share.ts` (`shareUrl`, `parseSharePath`); mirror it on the Flutter
side when the share buttons are wired up.

## Web files

| File                                | Purpose                                                      |
| ----------------------------------- | ------------------------------------------------------------ |
| `app/share/page.tsx`                | Static `/share/` route and metadata (noindex)                |
| `components/ShareLanding.tsx`       | Parses `/share/<kind>/<id>`, shows the app-open fallback      |
| `lib/share.ts`                      | URL builder, parser and Android `intent://` helper            |
| `public/.well-known/assetlinks.json`| Android Digital Asset Links file                             |
| `vercel.json`                       | Rewrites `/share/*` to the static `/share/` page              |
| `app/globals.css`                   | `share__*` styles                                            |

The site is a Next.js **static export** (`output: "export"`), so Next.js
`rewrites` in `next.config.mjs` are not supported. The wildcard rewrite lives in
`vercel.json` and only works on Vercel. Any other static host needs an equivalent
rewrite from `/share/*` to `/share/index.html`.

## Android Digital Asset Links

`public/.well-known/assetlinks.json` is served at:

```
https://www.kovadml.com/.well-known/assetlinks.json
```

It must be `200`, `application/json`, and must not redirect. The file contains
the **Play App Signing** SHA-256:

```
AC:E3:5F:E4:98:67:95:04:C0:45:E2:3A:84:98:E8:5A:66:EC:C4:64:9A:A2:BC:74:70:A9:28:2F:03:15:27:6F
```

Google re-signs production downloads with this key, so it is the one that
matters for Play Store installs. The local `~/.android/debug.keystore`
fingerprint is intentionally not listed; add it temporarily if you need App
Links to verify while running a debug build, but do not commit it to the
production file.

Optional additions:

- **Upload key** — only needed for release APKs installed outside Play. Get it
  with `keytool -list -v -keystore <upload-keystore>`.
- **CI debug key** — the `develop` workflow writes `android/ci-debug-key.properties`
  from the `DEBUG_KEYSTORE_BASE64` secret. Print its SHA-256 in the workflow log
  and add it if you test CI debug APKs.

Android caches the file. On Android 14 and below, reinstall the app to pick up a
change; on Android 15+ the system re-verifies periodically (up to 7 days).

## Verify after deploy

```bash
curl -i https://www.kovadml.com/.well-known/assetlinks.json
# 200, application/json, no Location header

curl -i https://www.kovadml.com/share/property/prop101/
# 200, the share landing page HTML

adb shell pm verify-app-links --re-verify com.kovamarketplace.app
adb shell pm get-app-links com.kovamarketplace.app
# www.kovadml.com: verified
```

To test the app hand-off directly:

```bash
adb shell am start -a android.intent.action.VIEW \
  -c android.intent.category.BROWSABLE \
  -d "https://www.kovadml.com/share/property/prop101"
```

> While the app is not on Play yet, a sideloaded debug build may need
> **Settings → Apps → Kova → Open by default → Add link** before Chrome hands
> the link over.

## Flutter follow-up (not applied yet)

These changes belong in `../kova-mobile-app` and are intentionally untouched.

1. **Manifest intent filter.** Add this inside the `.MainActivity` element in
   `android/app/src/main/AndroidManifest.xml`. Keep `autoVerify="true"`; do not
   add `flutter_deeplinking_enabled=false` because the app uses go_router's
   default deep-link handling.

   ```xml
   <intent-filter android:autoVerify="true">
     <action android:name="android.intent.action.VIEW" />
     <category android:name="android.intent.category.DEFAULT" />
     <category android:name="android.intent.category.BROWSABLE" />
     <data android:scheme="https" android:host="www.kovadml.com" android:pathPrefix="/share" />
   </intent-filter>
   ```

2. **Map the share path to app routes.** go_router will receive
   `/share/property/<id>`. Add a top-level redirect (or a dedicated redirecting
   route) that strips `/share`:

   ```dart
   redirect: (context, state) {
     final loc = state.matchedLocation;
     if (loc.startsWith('/share/')) return loc.substring('/share'.length);
     // …existing auth redirect…
   }
   ```

   Property, product, agent and seller are already guest-viewable, so shared
   links open without forcing a login. `showroom` and `invite` carry no type, so
   resolve the merchant from the id before choosing a route. The app's merchant
   type (`FeedType` / the public merchants `type` query) maps directly:

   | Merchant type | Public showroom     | App route      |
   | ------------- | ------------------- | -------------- |
   | `PROPERTY`    | Agent showroom      | `/agent/:id`   |
   | `PRODUCT`     | Seller showroom     | `/seller/:id`  |

   The agent list uses `merchantListNotifierProvider('property')`; the seller
   list uses `merchantListNotifierProvider('product')`. Send a `showroom` link
   to `/explore` until the type lookup exists.

3. **Replace the dummy share URLs.** In
   `lib/core/constants/app_strings.dart` the `dummyPropertyUrl`,
   `dummyProductUrl` and `dummyInviteUrl` values still point at `irent.ng`.
   Build real links with the same contract:

   ```dart
   String shareUrl(String kind, String id) =>
       'https://www.kovadml.com/share/$kind/$id';
   ```

   Use it in `property_detail_screen.dart`, `product_detail_screen.dart`,
   `agent_showroom_screen.dart`, `seller_showroom_screen.dart` and
   `invite_customer_sheet.dart`. The two showroom screens currently share
   `https://irent.ng/showroom/<id>`; prefer `agent` for a `PROPERTY` merchant
   and `seller` for a `PRODUCT` merchant, because the screen already knows the
   type. Use `showroom` only when the type is unknown and resolve it first.

   There is no public customer-user profile to share. The app's `/profile`
   route is the signed-in user's own account; only merchant showrooms are
   public.

4. **iOS later.** Universal Links need an `apple-app-site-association` file
   (`applinks` with the Apple Team ID and bundle id) at
   `https://www.kovadml.com/.well-known/apple-app-site-association` plus the
   Associated Domains capability. That is out of scope for the Android pass.
