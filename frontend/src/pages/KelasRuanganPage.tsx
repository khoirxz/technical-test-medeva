import { useState } from "react";
import { useKelasRuanganList } from "../hooks/useKelasRuangan";
import { useAuthStore } from "../stores/authStore";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PER_PAGE = 10;

export function KelasRuanganPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const user = useAuthStore((state) => state.user);
  const canManage = Boolean(user?.isAdmin);

  const kelasQuery = useKelasRuanganList(page, PER_PAGE, search);

  const totalPages = kelasQuery.data?.totalPages ?? 1;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      {/* Grid total 12 */}
      <div className="grid grid-cols-12 gap-4 ">
        {/* Grid 4 untuk list daftar kelas */}
        <div className="col-span-12 md:col-span-4 space-y-6 bg-white p-6 rounded-md shadow">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Tambah Kelas
              </h1>
            </div>

            {canManage ? (
              <button
                className="rounded-md bg-sky-500 px-4 py-2 text-sm text-white font-bold shadow"
                type="button"
              >
                Tambah
              </button>
            ) : null}
          </div>

          {/* Tabs filter */}
          <div className="flex flex-col justify-between gap-4">
            <p className="text-lg font-bold text-gray-700">Status</p>
            <Tabs>
              <TabsList className="w-full h-15! py-3! px-3 transition-all">
                <TabsTrigger value="all" className="h-10">
                  Semua
                </TabsTrigger>
                <TabsTrigger value="available" className="h-10">
                  Tersedia
                </TabsTrigger>
                <TabsTrigger value="occupied" className="h-10">
                  Terisi
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Search Input */}
          <div className="flex w-full">
            <input
              className="border border-gray-300 px-3 py-2 flex-1 rounded-l-md"
              placeholder="Cari ruangan..."
              type="text"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />
            <button
              className="px-3 py-3 border-sky-500 border bg-sky-500/10 rounded-r-md"
              type="button"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-sky-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </button>
          </div>

          {kelasQuery.isPending ? (
            <p className="mt-6 text-sm text-gray-600">Memuat data...</p>
          ) : null}
          {kelasQuery.isError ? (
            <p className="mt-6 text-sm text-red-700">
              {kelasQuery.error.message}
            </p>
          ) : null}

          {kelasQuery.data ? (
            <>
              {kelasQuery.data.data.map((kelas) => (
                <article className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-gray-900">
                      {kelas.namaKelas}
                    </span>
                    <span
                      className={`rounded-md px-3 py-1 text-xs font-semibold ${kelas.isActive ? "bg-green-800 text-white" : "bg-yellow-800 text-white"}`}
                    >
                      {kelas.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>

                  {canManage ? (
                    <div className="mt-4 flex gap-2">
                      <button
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700"
                        type="button"
                      >
                        Edit
                      </button>
                    </div>
                  ) : null}
                </article>
              ))}

              <nav className="mt-6 flex items-center justify-between gap-4">
                <button
                  className="rounded-md border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
                  disabled={page <= 1}
                  onClick={() =>
                    setPage((currentPage) => Math.max(1, currentPage - 1))
                  }
                  type="button"
                >
                  Sebelumnya
                </button>

                <span className="text-sm text-gray-600">
                  Halaman {page} dari {totalPages}
                </span>

                <button
                  className="rounded-md border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
                  disabled={page >= totalPages}
                  onClick={() => setPage((currentPage) => currentPage + 1)}
                  type="button"
                >
                  Berikutnya
                </button>
              </nav>
            </>
          ) : null}
        </div>
        {/* Grid 8 untuk detail ruangan */}
        <div className="col-span-12 md:col-span-8">
          <div className="bg-white p-6 rounded-md shadow">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                  Form Tambah Kelas
                </h1>
              </div>

              {canManage ? (
                <button
                  className="rounded-md bg-sky-500 px-4 py-2 text-sm text-white font-bold shadow"
                  type="button"
                >
                  Aktifkan
                </button>
              ) : null}
            </div>

            {/* Form */}
            <form className="mt-6 space-y-4">
              {/* Informasi Ruangan */}
              <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-600">
                  INFORMASI KELAS
                </h2>
                <div className="grid grid-cols-1 gap-4 mt-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Nama Kelas
                    </label>
                    <input
                      className="border border-gray-300 px-3 py-2 rounded-md"
                      placeholder="Kelas VIP, Kelas 1, Kelas 2, dll"
                      type="text"
                    />
                  </div>
                </div>
              </div>

              {/* Save Button dan Cancel Button */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  className="border border-red-600 hover:bg-red-200 text-red-600 font-medium py-2 px-4 rounded-md"
                  type="button"
                >
                  Batal
                </button>
                <button
                  className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 px-4 rounded-md"
                  type="submit"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
