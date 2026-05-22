import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { RoomCard } from "../components/RoomCard";
import { getKategoriRuangan } from "../services/roomService";
import { useAuthStore } from "../stores/authStore";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { facilityCategory } from "@/const/facilities";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const PER_PAGE = 6;

export function RoomsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const user = useAuthStore((state) => state.user);

  const roomsQuery = useQuery({
    queryKey: ["kategori-ruangan", { page, perPage: PER_PAGE, search }],
    queryFn: () => getKategoriRuangan({ page, perPage: PER_PAGE, search }),
  });

  const totalPages = roomsQuery.data?.totalPages ?? 1;
  const canManage = Boolean(user?.isAdmin);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      {/* Grid total 12 */}
      <div className="grid grid-cols-12 gap-4 ">
        {/* Grid 4 untuk list daftar ruangan */}
        <div className="col-span-12 md:col-span-4 flex flex-col justify-between bg-white p-6 rounded-md shadow">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Tambah Kategori Ruangan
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

          {roomsQuery.isPending ? (
            <p className="mt-6 text-sm text-gray-600">Memuat data...</p>
          ) : null}
          {roomsQuery.isError ? (
            <p className="mt-6 text-sm text-red-700">
              {roomsQuery.error.message}
            </p>
          ) : null}

          {roomsQuery.data ? (
            <>
              <section className="mt-6 grid grid-cols-1 max-h-110 overflow-y-auto">
                <div className="grid grid-cols-[50px_1fr_60px] items-center bg-gray-200 rounded-t-md border border-gray-300">
                  <div className="text-sm text-gray-600 flex items-center justify-center border-r border-gray-300 h-full">
                    <span className="font-bold">#</span>
                  </div>
                  <div className="text-sm text-gray-600 p-4">
                    <span className="font-bold">Kategori Ruangan</span>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-b-md">
                  {roomsQuery.data.data.map((room, index) => (
                    <RoomCard
                      canManage={canManage}
                      key={room.id}
                      room={room}
                      number={index + 1}
                    />
                  ))}
                </div>
              </section>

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
        <div className="col-span-12 md:col-span-8 bg-white p-6 rounded-md shadow">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Form Tambah Kategori Ruangan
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
                INFORMASI RUANGAN
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Nama / Nomor Ruangan
                  </label>
                  <input
                    className="border border-gray-300 px-3 py-2 rounded-md"
                    placeholder="nama / nomor ruangan"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Kelas
                  </label>
                  <input
                    className="border border-gray-300 px-3 py-2 rounded-md"
                    placeholder="Masukkan nama kelas"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Jumlah Kamar
                  </label>
                  <input
                    className="border border-gray-300 px-3 py-2 rounded-md"
                    placeholder="0"
                    type="number"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Harga Ruangan
                  </label>
                  <input
                    className="border border-gray-300 px-3 py-2 rounded-md"
                    placeholder="Masukkan nama kategori ruangan"
                    type="text"
                  />
                </div>
              </div>
            </div>

            {/* Informasi Ruangan 2 */}
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-600">
                INFORMASI RUANGAN
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                {/* Checkbox Buttons */}
                {facilityCategory.map((category) => (
                  <div key={category.id} className="flex items-center gap-3">
                    <Checkbox id={category.value} />
                    <Label htmlFor={category.value}>{category.title}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Informasi Ruangan 3 */}
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200 space-y-4">
              <h2 className="text-lg font-semibold text-gray-600">
                INFORMASI RUANGAN
              </h2>
              <div className="grid grid-cols-1 gap-4 mt-3">
                <div className="flex flex-col gap-3">
                  <h2 className="text-md font-medium text-gray-700">
                    Jenis Kelamin
                  </h2>
                  {/* Radio Buttons Jenis Kelamin */}
                  <RadioGroup
                    defaultValue="option-one"
                    className="flex flex-row gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Semua</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Laki-laki</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Perempuan</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 mt-3">
                <div className="flex flex-col gap-3">
                  <h2 className="text-md font-medium text-gray-700">Usia</h2>
                  {/* Radio Buttons Usia */}
                  <RadioGroup
                    defaultValue="option-one"
                    className="flex flex-row gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Semua</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Anak</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Dewasa</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 mt-3">
                <div className="flex flex-col gap-3">
                  <h2 className="text-md font-medium text-gray-700">
                    Penyakit
                  </h2>
                  {/* Radio Buttons Penyakit */}
                  <RadioGroup
                    defaultValue="option-one"
                    className="flex flex-row gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Semua</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Infeksius</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="option-one" id="option-one" />
                      <Label htmlFor="option-one">Non-Infeksius</Label>
                    </div>
                  </RadioGroup>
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
    </main>
  );
}
