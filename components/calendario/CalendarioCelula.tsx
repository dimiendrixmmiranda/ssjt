import { DiaCalendario } from "@/interface/Calendario";
import { EventoCalendario } from "./Calendario";
import { BloqueioAgenda } from "@/constants/dados";

interface Props {
	dia: DiaCalendario;
	eventos: EventoCalendario[];
	bloqueio?: BloqueioAgenda;
	dataSelecionada: Date | null;
	onSelecionarData: (data: Date) => void;
}

export default function CalendarioCelula({
	dia,
	eventos,
	bloqueio,
	dataSelecionada,
	onSelecionarData
}: Props) {
	const isSelecionado =
		dataSelecionada &&
		dia.data.getDate() === dataSelecionada.getDate() &&
		dia.data.getMonth() === dataSelecionada.getMonth() &&
		dia.data.getFullYear() === dataSelecionada.getFullYear();

	const isBloqueado = Boolean(bloqueio);

	const coresBloqueio = {
		FERIADO: "bg-red-100 border-red-300 text-red-700",
		PONTO_FACULTATIVO: "bg-yellow-100 border-yellow-300 text-yellow-700",
		EVENTO: "bg-blue-100 border-blue-300 text-blue-700",
	};

	const corBloqueio = bloqueio
		? coresBloqueio[bloqueio.tipo]
		: "";

	return (
		<div
			onClick={() => {
				if (!isBloqueado) {
					onSelecionarData(dia.data);
				}
			}}
			title={bloqueio ? `${bloqueio.titulo} (${bloqueio.tipo})` : undefined}
			className={`
				relative border h-16 w-16 p-1 transition
				${isBloqueado ? ` cursor-pointer ${corBloqueio}` : "cursor-pointer hover:bg-blue-200"}
				${isSelecionado && !isBloqueado ? "bg-blue-300 text-white" : ""}
				${!dia.isMesAtual && !isSelecionado && !isBloqueado ? "bg-zinc-300 text-zinc-400" : ""}
			`}
		>
			<div
				className={`
                    w-8
                    h-8
                    rounded-full
                    flex
                    items-center
                    justify-center
                    font-medium
                    ${dia.isHoje && "bg-blue-600 text-white"}
                `}
			>
				{dia.dia}
			</div>

			{isBloqueado && (
				<div className="absolute bottom-1 left-1 text-red-600 text-xs font-bold">
					!
				</div>
			)}

			{eventos.length > 0 && (
				<div className="absolute top-1 right-[2px] grid grid-cols-3 gap-[2px] max-w-[30px]">
					{eventos.map((evento, index) => (
						<div
							key={index}
							className="w-2 h-2 rounded-full border border-zinc-400"
							style={{ backgroundColor: evento.cor }}
							title={evento.profissional}
						/>
					))}
				</div>
			)}
		</div>
	);
}