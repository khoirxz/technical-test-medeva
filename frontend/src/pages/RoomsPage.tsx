import { useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import * as yup from "yup";
import { useKategoriRuanganList } from "../hooks/useKategoriRuangan";
import {
  useCreateKategoriRuangan,
  useUpdateKategoriRuangan,
} from "../hooks/useKategoriRuanganMutations";
import { useKelasRuanganList } from "../hooks/useKelasRuangan";
import { useAuthStore } from "../stores/authStore";
import { RoomCard } from "../components/RoomCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { facilityCategory } from "@/const/facilities";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { ChevronDown } from "lucide-react";

const PER_PAGE = 6;

const kategoriFormSchema = yup.object({
  namaRuangan: yup.string().required("Nama ruangan wajib diisi"),
  kelasRuanganId: yup.string().required("Kelas ruangan wajib dipilih"),
  jumlahKamar: yup
    .number()
    .typeError("Jumlah kamar harus berupa angka")
    .integer("Jumlah kamar harus bilangan bulat")
    .min(0, "Jumlah kamar tidak boleh negatif")
    .required("Jumlah kamar wajib diisi"),
  hargaRuangan: yup.string().required("Harga ruangan wajib diisi"),
});

type RoomFormErrors = {
  namaRuangan?: string;
  kelasRuanganId?: string;
  jumlahKamar?: string;
  hargaRuangan?: string;
};

export function RoomsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [showForm, setShowForm] = useState(false);
  const user = useAuthStore((state) => state.user);
  const canManage = Boolean(user?.isAdmin);

  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false }) as { kategoriId?: string };
  const selectedKategoriId = searchParams.kategoriId ?? null;

  const roomsQuery = useKategoriRuanganList(page, PER_PAGE, search, status);
  const createMutation = useCreateKategoriRuangan();
  const updateMutation = useUpdateKategoriRuangan();

  const totalPages = roomsQuery.data?.totalPages ?? 1;

  const selectedKategori = roomsQuery.data?.data.find(
    (k) => k.id === selectedKategoriId,
  );

  const isEditing = selectedKategoriId !== null;

  const handleTambah = () => {
    setShowForm(true);
    void navigate({ to: "/kategori-ruangan", search: {} });
  };

  const handleManage = (kategoriId: string) => {
    setShowForm(true);
    void navigate({ to: "/kategori-ruangan", search: { kategoriId } });
  };

  const handleCancel = () => {
    setShowForm(false);
    void navigate({ to: "/kategori-ruangan", search: {} });
  };

  const mutateError = createMutation.error ?? updateMutation.error;
  const isMutating = createMutation.isPending || updateMutation.isPending;

  const formTitle = isEditing
    ? "Edit Kategori Ruangan"
    : "Form Tambah Kategori Ruangan";

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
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
                onClick={handleTambah}
              >
                Tambah
              </button>
            ) : null}
          </div>

          {/* Tabs filter */}
          <div className="flex flex-col justify-between gap-4">
            <p className="text-lg font-bold text-gray-700">Status</p>
            <Tabs value={status} onValueChange={(val) => { setPage(1); setStatus(val); }}>
              <TabsList className="w-full h-15! py-3! px-3 transition-all">
                <TabsTrigger value="all" className="h-10">
                  Semua
                </TabsTrigger>
                <TabsTrigger value="active" className="h-10">
                  Tersedia
                </TabsTrigger>
                <TabsTrigger value="inactive" className="h-10">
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
                      onManage={handleManage}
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
        <div className="col-span-12 md:col-span-8">
          {showForm || isEditing ? (
            <div className="bg-white p-6 rounded-md shadow">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl font-semibold text-gray-900">
                    {formTitle}
                  </h1>
                </div>

                {canManage && isEditing ? (
                  <button
                    className="rounded-md bg-sky-500 px-4 py-2 text-sm text-white font-bold shadow"
                    type="button"
                    onClick={() => {
                      updateMutation.mutate(
                        {
                          id: selectedKategoriId,
                          payload: { isActive: !selectedKategori?.isActive },
                        },
                        { onSuccess: () => handleCancel() },
                      );
                    }}
                  >
                    {selectedKategori?.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                ) : null}
              </div>

              {mutateError ? (
                <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                  {mutateError.message}
                </p>
              ) : null}

              <RoomForm
                key={selectedKategoriId ?? "create"}
                initialNamaRuangan={selectedKategori?.namaRuangan ?? ""}
                initialKelasRuanganId={selectedKategori?.kelasRuanganId ?? ""}
                initialKelasName={
                  selectedKategori?.kelasRuangan?.namaKelas ?? ""
                }
                initialJumlahKamar={selectedKategori?.jumlahKamar ?? 0}
                initialHargaRuangan={selectedKategori?.hargaRuangan ?? ""}
                initialJenisKelamin={selectedKategori?.jenisKelamin ?? "semua"}
                initialUsia={selectedKategori?.usia ?? "semua"}
                initialPenyakit={selectedKategori?.penyakit ?? "semua"}
                initialFasilitas={
                  selectedKategori?.fasilitasRuangan
                    ? selectedKategori.fasilitasRuangan
                        .split(",")
                        .filter(Boolean)
                    : []
                }
                isEditing={isEditing}
                isMutating={isMutating}
                selectedKategoriId={selectedKategoriId}
                createMutation={createMutation}
                updateMutation={updateMutation}
                onCancel={handleCancel}
              />
            </div>
          ) : (
            <div className="bg-white p-6 rounded-md shadow flex flex-col items-center justify-center min-h-[200px]">
              <p className="text-gray-500 text-sm">
                Pilih kategori ruangan untuk diedit atau tekan tombol Tambah
                untuk menambahkan kategori ruangan baru.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function RoomForm({
  initialNamaRuangan,
  initialKelasRuanganId,
  initialKelasName,
  initialJumlahKamar,
  initialHargaRuangan,
  initialJenisKelamin,
  initialUsia,
  initialPenyakit,
  initialFasilitas,
  isEditing,
  isMutating,
  selectedKategoriId,
  createMutation,
  updateMutation,
  onCancel,
}: {
  initialNamaRuangan: string;
  initialKelasRuanganId: string;
  initialKelasName: string;
  initialJumlahKamar: number;
  initialHargaRuangan: string;
  initialJenisKelamin: string;
  initialUsia: string;
  initialPenyakit: string;
  initialFasilitas: string[];
  isEditing: boolean;
  isMutating: boolean;
  selectedKategoriId: string | null;
  createMutation: ReturnType<typeof useCreateKategoriRuangan>;
  updateMutation: ReturnType<typeof useUpdateKategoriRuangan>;
  onCancel: () => void;
}) {
  const [namaRuangan, setNamaRuangan] = useState(initialNamaRuangan);
  const [kelasRuanganId, setKelasRuanganId] = useState(initialKelasRuanganId);
  const [kelasName, setKelasName] = useState(initialKelasName);
  const [jumlahKamar, setJumlahKamar] = useState(initialJumlahKamar);
  const [hargaRuangan, setHargaRuangan] = useState(initialHargaRuangan);
  const [jenisKelamin, setJenisKelamin] = useState(initialJenisKelamin);
  const [usia, setUsia] = useState(initialUsia);
  const [penyakit, setPenyakit] = useState(initialPenyakit);
  const [selectedFasilitas, setSelectedFasilitas] =
    useState<string[]>(initialFasilitas);
  const [errors, setErrors] = useState<RoomFormErrors>({});
  const [isOpenKelas, setIsOpenKelas] = useState(false);

  const {
    data: kelasData,
    isLoading: isKelasLoading,
    isError: isKelasError,
  } = useKelasRuanganList(1, 20, "", "all");

  const handleFasilitasToggle = (value: string) => {
    setSelectedFasilitas((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value],
    );
  };

  const handleClearError = (field: keyof RoomFormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const validated = await kategoriFormSchema.validate(
        {
          namaRuangan,
          kelasRuanganId,
          jumlahKamar,
          hargaRuangan,
        },
        { abortEarly: false },
      );

      const fasilitasRuangan =
        selectedFasilitas.length > 0 ? selectedFasilitas.join(",") : null;

      if (isEditing && selectedKategoriId) {
        updateMutation.mutate(
          {
            id: selectedKategoriId,
            payload: {
              namaRuangan: validated.namaRuangan,
              kelasRuanganId: validated.kelasRuanganId,
              jumlahKamar: validated.jumlahKamar,
              hargaRuangan: validated.hargaRuangan,
              jenisKelamin,
              usia,
              penyakit,
              fasilitasRuangan,
            },
          },
          { onSuccess: onCancel },
        );
      } else {
        createMutation.mutate(
          {
            namaRuangan: validated.namaRuangan,
            kelasRuanganId: validated.kelasRuanganId,
            jumlahKamar: validated.jumlahKamar,
            hargaRuangan: validated.hargaRuangan,
            jenisKelamin,
            usia,
            penyakit,
            fasilitasRuangan,
            isActive: true,
          },
          { onSuccess: onCancel },
        );
      }
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const fieldErrors: RoomFormErrors = {};
        for (const err of error.inner) {
          const field = err.path as keyof RoomFormErrors;
          if (field && !fieldErrors[field]) {
            fieldErrors[field] = err.message;
          }
        }
        setErrors(fieldErrors);
      }
    }
  };

  return (
    <>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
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
                className={`border px-3 py-2 rounded-md ${errors.namaRuangan ? "border-red-500" : "border-gray-300"}`}
                placeholder="nama / nomor ruangan"
                type="text"
                value={namaRuangan}
                onChange={(e) => {
                  setNamaRuangan(e.target.value);
                  handleClearError("namaRuangan");
                }}
              />
              {errors.namaRuangan ? (
                <span className="text-xs text-red-600">
                  {errors.namaRuangan}
                </span>
              ) : null}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Kelas
              </label>
              <div className="relative w-full">
                <input
                  className={`border px-3 py-2 rounded-md w-full ${errors.kelasRuanganId ? "border-red-500" : "border-gray-300"}`}
                  placeholder="Pilih kelas..."
                  type="text"
                  value={kelasName}
                  onClick={() => setIsOpenKelas(true)}
                  readOnly
                />
                <ChevronDown className="size-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
              {errors.kelasRuanganId ? (
                <span className="text-xs text-red-600">
                  {errors.kelasRuanganId}
                </span>
              ) : null}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Jumlah Kamar
              </label>
              <input
                className={`border px-3 py-2 rounded-md ${errors.jumlahKamar ? "border-red-500" : "border-gray-300"}`}
                placeholder="0"
                type="number"
                value={jumlahKamar}
                onChange={(e) => {
                  setJumlahKamar(Number(e.target.value));
                  handleClearError("jumlahKamar");
                }}
              />
              {errors.jumlahKamar ? (
                <span className="text-xs text-red-600">
                  {errors.jumlahKamar}
                </span>
              ) : null}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Harga Ruangan
              </label>
              <input
                className={`border px-3 py-2 rounded-md ${errors.hargaRuangan ? "border-red-500" : "border-gray-300"}`}
                placeholder="Rp ..."
                type="text"
                value={hargaRuangan}
                onChange={(e) => {
                  setHargaRuangan(e.target.value);
                  handleClearError("hargaRuangan");
                }}
              />
              {errors.hargaRuangan ? (
                <span className="text-xs text-red-600">
                  {errors.hargaRuangan}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {/* Fasilitas */}
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-600">
            FASILITAS RUANGAN
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
            {facilityCategory.map((category) => (
              <div key={category.id} className="flex items-center gap-3">
                <Checkbox
                  id={`fasilitas-${category.value}`}
                  checked={selectedFasilitas.includes(category.value)}
                  onCheckedChange={() => handleFasilitasToggle(category.value)}
                />
                <Label htmlFor={`fasilitas-${category.value}`}>
                  {category.title}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Informasi tambahan */}
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 space-y-4">
          <h2 className="text-lg font-semibold text-gray-600">
            INFORMASI RUANGAN
          </h2>

          {/* Jenis Kelamin */}
          <div className="flex flex-col gap-3">
            <h2 className="text-md font-medium text-gray-700">
              Jenis Kelamin
            </h2>
            <RadioGroup
              value={jenisKelamin}
              onValueChange={setJenisKelamin}
              className="flex flex-row gap-4"
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value="semua" id="jenis-kelamin-semua" />
                <Label htmlFor="jenis-kelamin-semua">Semua</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value="laki-laki" id="jenis-kelamin-laki" />
                <Label htmlFor="jenis-kelamin-laki">Laki-laki</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value="perempuan" id="jenis-kelamin-perempuan" />
                <Label htmlFor="jenis-kelamin-perempuan">Perempuan</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Usia */}
          <div className="flex flex-col gap-3">
            <h2 className="text-md font-medium text-gray-700">Usia</h2>
            <RadioGroup
              value={usia}
              onValueChange={setUsia}
              className="flex flex-row gap-4"
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value="semua" id="usia-semua" />
                <Label htmlFor="usia-semua">Semua</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value="anak" id="usia-anak" />
                <Label htmlFor="usia-anak">Anak</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value="dewasa" id="usia-dewasa" />
                <Label htmlFor="usia-dewasa">Dewasa</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Penyakit */}
          <div className="flex flex-col gap-3">
            <h2 className="text-md font-medium text-gray-700">Penyakit</h2>
            <RadioGroup
              value={penyakit}
              onValueChange={setPenyakit}
              className="flex flex-row gap-4"
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value="semua" id="penyakit-semua" />
                <Label htmlFor="penyakit-semua">Semua</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value="infeksius" id="penyakit-infeksius" />
                <Label htmlFor="penyakit-infeksius">Infeksius</Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem
                  value="non-infeksius"
                  id="penyakit-non-infeksius"
                />
                <Label htmlFor="penyakit-non-infeksius">Non-Infeksius</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        {/* Save dan Cancel */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="border border-red-600 hover:bg-red-200 text-red-600 font-medium py-2 px-4 rounded-md"
            type="button"
            onClick={onCancel}
          >
            Batal
          </button>
          <button
            className="bg-sky-500 hover:bg-sky-600 text-white font-medium py-2 px-4 rounded-md disabled:opacity-60"
            disabled={isMutating}
            type="submit"
          >
            {isMutating ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>

      <CommandDialog open={isOpenKelas} onOpenChange={setIsOpenKelas}>
        <Command>
          <CommandInput placeholder="Cari kelas..." />
          <CommandList>
            <CommandEmpty>Tidak ditemukan.</CommandEmpty>
            <CommandGroup heading="Kelas">
              {isKelasLoading ? (
                <CommandItem disabled>Memuat...</CommandItem>
              ) : isKelasError ? (
                <CommandItem disabled>Gagal memuat data</CommandItem>
              ) : (
                kelasData?.data.map((kelas) => (
                  <CommandItem
                    key={kelas.id}
                    onSelect={() => {
                      setKelasRuanganId(kelas.id);
                      setKelasName(kelas.namaKelas);
                      handleClearError("kelasRuanganId");
                      setIsOpenKelas(false);
                    }}
                  >
                    {kelas.namaKelas}
                  </CommandItem>
                ))
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
