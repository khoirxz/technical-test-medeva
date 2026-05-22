import { useState } from "react";
import * as yup from "yup";
import { useKelasRuanganList } from "@/hooks/useKelasRuangan";
import {
  useCreateKategoriRuangan,
  useUpdateKategoriRuangan,
} from "@/hooks/useKategoriRuanganMutations";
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

type RoomFormProps = {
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
};

export function RoomForm({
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
}: RoomFormProps) {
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
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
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
              <label className="text-sm font-medium text-gray-700">Kelas</label>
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
            <h2 className="text-md font-medium text-gray-700">Jenis Kelamin</h2>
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
                <RadioGroupItem
                  value="perempuan"
                  id="jenis-kelamin-perempuan"
                />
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
