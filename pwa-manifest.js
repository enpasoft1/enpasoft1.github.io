<script>
(function() {
  const currentPage = window.location.pathname;

  const manifest = {
    id: currentPage,
    name: "EpitechGh School Management System",
    short_name: "EduCare-360",
    description: "EpitechGh School Management System",
    start_url: currentPage,
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#0a1628",
    theme_color: "#0a1628",
    prefer_related_applications: false,
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable"
      }
    ]
  };

  const manifestBlob = new Blob(
    [JSON.stringify(manifest)],
    { type: "application/manifest+json" }
  );

  const manifestURL = URL.createObjectURL(manifestBlob);

  const manifestLink = document.createElement("link");
  manifestLink.rel = "manifest";
  manifestLink.href = manifestURL;

  document.head.appendChild(manifestLink);
})();
</script>
