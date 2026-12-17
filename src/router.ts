export function route(hash: string) {
  switch (hash) {
    case "#artist":
      return "artist";
    case "#contact":
      return "contact";
    default:
      return "gallery";
  }
}
