import { permanentRedirect } from "next/navigation";

// A Dépayser Conference Paris 2026 já aconteceu (18/10/2026).
// Links antigos (bio, QR codes, posts) caem direto na home da Academy.
export default function ConferencePage() {
  permanentRedirect("/");
}
