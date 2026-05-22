import type { IKategoriRuanganListItem } from '@medeva/shared'

interface RoomCardProps {
  room: IKategoriRuanganListItem
  canManage: boolean
}

export function RoomCard({ room, canManage }: RoomCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{room.namaRuangan}</h2>
          <p className="text-sm text-gray-500">{room.kelasRuangan?.namaKelas ?? 'Tanpa kelas'}</p>
        </div>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">
          {room.isActive ? 'Aktif' : 'Nonaktif'}
        </span>
      </div>

      <dl className="mt-4 space-y-2 text-sm text-gray-700">
        <div className="flex justify-between gap-4">
          <dt>Harga</dt>
          <dd className="font-medium">Rp {room.hargaRuangan}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Jenis kelamin</dt>
          <dd>{room.jenisKelamin ?? '-'}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Usia</dt>
          <dd>{room.usia ?? '-'}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Penyakit</dt>
          <dd>{room.penyakit ?? '-'}</dd>
        </div>
      </dl>

      {canManage ? (
        <div className="mt-4 flex gap-2">
          <button className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700" type="button">
            Edit
          </button>
        </div>
      ) : null}
    </article>
  )
}
