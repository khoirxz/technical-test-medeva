import type { IKategoriRuanganListItem } from "@medeva/shared";
import { ArrowRight } from "lucide-react";

interface RoomCardProps {
  room: IKategoriRuanganListItem;
  canManage: boolean;
  number: number;
  onManage?: (id: string) => void;
}

export function RoomCard({ room, canManage, number, onManage }: RoomCardProps) {
  return (
    <article className="grid grid-cols-[50px_1fr_60px] border-t border-gray-300">
      <div className="text-sm text-gray-600 flex items-center justify-center border-r border-gray-300 h-full">
        <span className="font-bold">{number}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start gap-3">
          <span className="text-lg font-semibold text-gray-900">
            {room.namaRuangan}
          </span>
          <span
            className={`rounded-md px-3 py-1 text-xs font-semibold ${room.isActive ? "bg-green-800 text-white" : "bg-yellow-800 text-white"}`}
          >
            {room.isActive ? "Aktif" : "Nonaktif"}
          </span>
        </div>
        <div>
          <p className="text-sm text-gray-500">
            Kelas: {room.kelasRuangan?.namaKelas ?? "Tanpa kelas"}
          </p>
          <p className="text-sm text-gray-500">Harga: Rp {room.hargaRuangan}</p>
          <p className="text-sm text-gray-500">
            Jenis kelamin: {room.jenisKelamin ?? "-"}
          </p>
          <p className="text-sm text-gray-500">Usia: {room.usia ?? "-"}</p>
          <p className="text-sm text-gray-500">
            Penyakit: {room.penyakit ?? "-"}
          </p>
        </div>
      </div>

      {canManage ? (
        <div className="text-sm text-gray-600 flex items-center justify-center border-l border-gray-300 h-full p-3">
          <button
            className="rounded-full border border-gray-300 p-3 text-sm text-gray-700 shadow bg-sky-500"
            type="button"
            onClick={() => onManage?.(room.id)}
          >
            <ArrowRight className="size-4 text-white" />
          </button>
        </div>
      ) : null}
    </article>
  );
}
