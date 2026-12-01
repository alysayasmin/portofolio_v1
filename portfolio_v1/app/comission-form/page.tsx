import { permanentRedirect } from "next/navigation";

// URL lama (salah ketik) dialihkan ke /commission-form supaya link lama tetap jalan.
// Folder app/comission-form ini boleh dihapus kalau sudah tidak ada yang memakai URL lama.
export default function LegacyCommissionFormPage() {
  permanentRedirect("/commission-form");
}
