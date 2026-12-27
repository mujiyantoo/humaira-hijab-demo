import Header from "../../components/Header";
import Footer from "../../components/Footer";
import AdminOrders from "../../components/AdminOrders";

export const metadata = {
  title: "Admin Order — Humaira Hijab",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-3xl text-burgundy">Admin Order</h1>
        <p className="mt-1 text-sm text-mauve">
          Teruskan order ke Evermos, lalu isi kurir dan nomor resi di sini.
        </p>
        <div className="mt-6">
          <AdminOrders />
        </div>
      </main>
      <Footer />
    </>
  );
}
