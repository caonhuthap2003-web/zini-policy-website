import { SITE } from "@/config/site";

export const Seo = ({ title, description, path }) => {
  const url = `${SITE.siteUrl}${path}`;
  const full = `${title} | Zini Music Center`;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />

    </>
  );
};
