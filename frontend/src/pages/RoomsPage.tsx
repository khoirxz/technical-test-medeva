import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { RoomCard } from '../components/RoomCard'
import { getKategoriRuangan } from '../services/roomService'
import { useAuthStore } from '../stores/authStore'

const PER_PAGE = 6

export function RoomsPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const user = useAuthStore((state) => state.user)

  const roomsQuery = useQuery({
    queryKey: ['kategori-ruangan', { page, perPage: PER_PAGE, search }],
    queryFn: () => getKategoriRuangan({ page, perPage: PER_PAGE, search }),
  })

  const totalPages = roomsQuery.data?.totalPages ?? 1
  const canManage = Boolean(user?.isAdmin)

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Kategori Ruangan</h1>
          <p className="mt-1 text-sm text-gray-600">Daftar ruangan dengan pagination dan pencarian.</p>
        </div>

        {canManage ? (
          <button className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white" type="button">
            Tambah Ruangan
          </button>
        ) : null}
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700">
          Cari ruangan
          <input
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 md:max-w-sm"
            onChange={(event) => {
              setPage(1)
              setSearch(event.target.value)
            }}
            placeholder="Cari nama ruangan"
            type="search"
            value={search}
          />
        </label>
      </div>

      {roomsQuery.isPending ? <p className="mt-6 text-sm text-gray-600">Memuat data...</p> : null}
      {roomsQuery.isError ? <p className="mt-6 text-sm text-red-700">{roomsQuery.error.message}</p> : null}

      {roomsQuery.data ? (
        <>
          <section className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {roomsQuery.data.data.map((room) => (
              <RoomCard canManage={canManage} key={room.id} room={room} />
            ))}
          </section>

          <nav className="mt-6 flex items-center justify-between gap-4">
            <button
              className="rounded-md border border-gray-300 px-3 py-2 text-sm disabled:opacity-50"
              disabled={page <= 1}
              onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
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
    </main>
  )
}
