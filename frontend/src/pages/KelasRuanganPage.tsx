import { useEffect, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useKelasRuanganList } from "../hooks/useKelasRuangan";
import {
  useCreateKelasRuangan,
  useUpdateKelasRuangan,
} from "../hooks/useKelasRuanganMutations";
import { useAuthStore } from "../stores/authStore";
import { KelasForm } from "../components/KelasForm";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useIsMobile } from "@/hooks/use-mobile";

const PER_PAGE = 10;

export function KelasRuanganPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [showForm, setShowForm] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmTargetIsActive, setConfirmTargetIsActive] = useState(false);
  const [showAccordion, setShowAccordion] = useState<string>("item-1");

  const user = useAuthStore((state) => state.user);
  const canManage = Boolean(user?.isAdmin);

  const isMobile = useIsMobile();
  useEffect(() => {
    if (!isMobile) {
      setShowAccordion("item-1");
    }
  }, [isMobile]);

  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false }) as { kelasId?: string };
  const selectedKelasId = searchParams.kelasId ?? null;

  const kelasQuery = useKelasRuanganList(page, PER_PAGE, search, status);
  const createMutation = useCreateKelasRuangan();
  const updateMutation = useUpdateKelasRuangan();

  const totalPages = kelasQuery.data?.totalPages ?? 1;

  const selectedKelas = kelasQuery.data?.data.find(
    (kelas) => kelas.id === selectedKelasId,
  );

  const isEditing = selectedKelasId !== null;

  const handleTambah = () => {
    setShowForm(true);
    void navigate({ to: "/kelas-ruangan", search: {} });
  };

  const handleManage = (kelasId: string) => {
    setShowForm(true);
    void navigate({ to: "/kelas-ruangan", search: { kelasId } });
  };

  const handleCancel = () => {
    setShowForm(false);
    void navigate({ to: "/kelas-ruangan", search: {} });
  };

  const mutateError = createMutation.error ?? updateMutation.error;
  const isMutating = createMutation.isPending || updateMutation.isPending;

  const formTitle = isEditing ? "Edit Kelas" : "Form Tambah Kelas";
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      {/* Grid total 12 */}
      <div className="grid grid-cols-12 gap-4 ">
        {/* Grid 4 untuk list daftar kelas */}
        <div className="col-span-12 md:col-span-4 space-y-6 bg-white p-6 rounded-md shadow">
          <Accordion
            defaultValue={["item-1"]}
            value={[showAccordion]}
            onValueChange={(value) => setShowAccordion(value[0] ?? "")}
          >
            <AccordionItem value="item-1">
              {isMobile ? <AccordionTrigger></AccordionTrigger> : null}

              <AccordionContent className="flex flex-col gap-5 justify-between">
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
                      onClick={handleTambah}
                    >
                      Tambah
                    </button>
                  ) : null}
                </div>

                {/* Tabs filter */}
                <div className="flex flex-col justify-between gap-4">
                  <p className="text-lg font-bold text-gray-700">Status</p>
                  <Tabs
                    value={status}
                    onValueChange={(val) => {
                      setPage(1);
                      setStatus(val);
                    }}
                  >
                    <TabsList className="w-full h-15! py-3! px-3 transition-all">
                      <TabsTrigger value="all" className="h-10">
                        SEMUA
                      </TabsTrigger>
                      <TabsTrigger value="active" className="h-10">
                        AKTIF
                      </TabsTrigger>
                      <TabsTrigger value="inactive" className="h-10">
                        NON AKTIF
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
                              onClick={() => handleManage(kelas.id)}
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
                        onClick={() =>
                          setPage((currentPage) => currentPage + 1)
                        }
                        type="button"
                      >
                        Berikutnya
                      </button>
                    </nav>
                  </>
                ) : null}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
                      setConfirmTargetIsActive(!selectedKelas?.isActive);
                      setConfirmOpen(true);
                    }}
                  >
                    {selectedKelas?.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                ) : null}
              </div>

              {mutateError ? (
                <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                  {mutateError.message}
                </p>
              ) : null}

              <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                <DialogContent className="p-0">
                  <DialogHeader className="border-b border-zinc-300 p-4">
                    <DialogTitle>Konfirmasi Status</DialogTitle>
                    <DialogDescription>
                      Apakah anda yakin ingin Men-
                      {confirmTargetIsActive ? "Aktifkan" : "Nonaktifkan"}?
                    </DialogDescription>
                  </DialogHeader>
                  <div className="p-4">
                    Apakah anda yakin ingin Men-
                    {confirmTargetIsActive ? "Aktifkan" : "Nonaktifkan"}?
                  </div>
                  <DialogFooter className="m-0!">
                    <Button
                      className="bg-red-300/20 text-red-500 border border-red-500"
                      variant="outline"
                      onClick={() => setConfirmOpen(false)}
                    >
                      Batal
                    </Button>
                    <Button
                      onClick={() => {
                        updateMutation.mutate(
                          {
                            id: selectedKelasId!,
                            payload: { isActive: confirmTargetIsActive },
                          },
                          {
                            onSuccess: () => {
                              setConfirmOpen(false);
                              handleCancel();
                            },
                          },
                        );
                      }}
                    >
                      Ya
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <KelasForm
                key={selectedKelasId ?? "create"}
                initialNamaKelas={selectedKelas?.namaKelas ?? ""}
                isEditing={isEditing}
                isMutating={isMutating}
                selectedKelasId={selectedKelasId}
                createMutation={createMutation}
                updateMutation={updateMutation}
                onCancel={handleCancel}
              />
            </div>
          ) : (
            <div className="bg-white p-6 rounded-md shadow flex flex-col items-center justify-center min-h-[200px]">
              <p className="text-gray-500 text-sm">
                Pilih kelas untuk diedit atau tekan tombol Tambah untuk
                menambahkan kelas baru.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
