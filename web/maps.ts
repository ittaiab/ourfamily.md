type Point = { lat?: number; lng?: number };

// Plain links, so nothing about a place leaves the archive until someone clicks.
export function mapLinks({ lat, lng }: Point) {
  if (lat == null || lng == null) return [];
  const at = encodeURIComponent(lat + "," + lng);
  const nearby = encodeURIComponent("nearcoord:10km," + lat + "," + lng);
  return [
    {
      label: "Google Maps",
      url: "https://www.google.com/maps/search/?api=1&query=" + at,
    },
    {
      label: "Street View",
      url:
        "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" + at,
    },
    {
      label: "Photos of the area",
      url:
        "https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=" +
        nearby,
    },
  ];
}
