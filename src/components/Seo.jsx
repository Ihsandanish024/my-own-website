const SITE_ORIGIN = "https://my-own-website-seven-eta.vercel.app";

export const absoluteUrl = (path) => `${SITE_ORIGIN}${path}`;

const Seo = ({
  title,
  description,
  path,
  robots = "index,follow",
  type = "website",
  structuredData,
}) => (
  <>
    <title>{title}</title>
    <meta name="description" content={description} />
    {path ? <link rel="canonical" href={absoluteUrl(path)} /> : null}
    <meta property="og:type" content={type} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    {path ? <meta property="og:url" content={absoluteUrl(path)} /> : null}
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="robots" content={robots} />
    {(Array.isArray(structuredData) ? structuredData : [structuredData])
      .filter(Boolean)
      .map((schema, index) => (
        <script
          key={`${schema["@type"]}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
  </>
);

export default Seo;
