import { useState } from "react";
import * as yup from "yup";
import {
  useCreateKelasRuangan,
  useUpdateKelasRuangan,
} from "@/hooks/useKelasRuanganMutations";

const kelasFormSchema = yup.object({
  namaKelas: yup
    .string()
    .required("Nama kelas wajib diisi")
    .min(2, "Nama kelas minimal 2 karakter")
    .max(100, "Nama kelas maksimal 100 karakter"),
});

type KelasFormErrors = {
  namaKelas?: string;
};

type KelasFormProps = {
  initialNamaKelas: string;
  isEditing: boolean;
  isMutating: boolean;
  selectedKelasId: string | null;
  createMutation: ReturnType<typeof useCreateKelasRuangan>;
  updateMutation: ReturnType<typeof useUpdateKelasRuangan>;
  onCancel: () => void;
};

export function KelasForm({
  initialNamaKelas,
  isEditing,
  isMutating,
  selectedKelasId,
  createMutation,
  updateMutation,
  onCancel,
}: KelasFormProps) {
  const [namaKelas, setNamaKelas] = useState(initialNamaKelas);
  const [errors, setErrors] = useState<KelasFormErrors>({});

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const validated = await kelasFormSchema.validate(
        { namaKelas },
        { abortEarly: false },
      );

      if (isEditing && selectedKelasId) {
        updateMutation.mutate(
          { id: selectedKelasId, payload: { namaKelas: validated.namaKelas } },
          { onSuccess: onCancel },
        );
      } else {
        createMutation.mutate(
          { namaKelas: validated.namaKelas, isActive: true },
          { onSuccess: onCancel },
        );
      }
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const fieldErrors: KelasFormErrors = {};
        for (const err of error.inner) {
          const field = err.path as keyof KelasFormErrors;
          if (field && !fieldErrors[field]) {
            fieldErrors[field] = err.message;
          }
        }
        setErrors(fieldErrors);
      }
    }
  };

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-600">INFORMASI KELAS</h2>
        <div className="grid grid-cols-1 gap-4 mt-3">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">
              Nama Kelas
            </label>
            <input
              className={`border px-3 py-2 rounded-md ${errors.namaKelas ? "border-red-500" : "border-gray-300"}`}
              placeholder="Kelas VIP, Kelas 1, Kelas 2, dll"
              type="text"
              value={namaKelas}
              onChange={(e) => {
                setNamaKelas(e.target.value);
                if (errors.namaKelas) {
                  setErrors((prev) => ({ ...prev, namaKelas: undefined }));
                }
              }}
            />
            {errors.namaKelas ? (
              <span className="text-xs text-red-600">{errors.namaKelas}</span>
            ) : null}
          </div>
        </div>
      </div>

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
  );
}
