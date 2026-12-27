import Header from "../../components/Header";
import Footer from "../../components/Footer";
import CheckoutForm from "../../components/CheckoutForm";

export const metadata = {
  title: "Checkout — Humaira Hijab",
  description: "Lengkapi alamat pengiriman untuk menyelesaikan pesanan.",
};

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="font-display text-3xl text-burgundy">Checkout</h1>
        <p className="mt-1 text-sm text-mauve">
          Isi alamat pengiriman. Kami konfirmasi ongkir via WhatsApp sebelum pembayaran.
        </p>
        <div className="mt-6">
          <CheckoutForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
