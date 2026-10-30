import { site } from "@/lib/site";

/**
 * Open Graph app-link hints use RDFa `property` attributes, which the Next.js
 * `metadata.other` helper cannot express (it always emits `name`). Rendering
 * the three tags here lets React hoist them into the document head.
 */
export function ShareAppLinks({ appUrl }: { appUrl: string }) {
  return (
    <>
      <meta property="al:android:package" content={site.androidPackage} />
      <meta property="al:android:app_name" content="Kova" />
      <meta property="al:android:url" content={appUrl} />
    </>
  );
}
