import CalendarioCelula from "./CalendarioCelula";
import { EventoCalendario } from "./Calendario";
import { DiaCalendario } from "@/interface/Calendario";
import { BloqueioAgenda } from "@/constants/dados";

interface Props {
	dias: DiaCalendario[]
	eventos: EventoCalendario[]
	bloqueios: BloqueioAgenda[]
	dataSelecionada: Date | null
	onSelecionarData: (data: Date) => void
}

export default function CalendarioGrid({
	dias,
	eventos,
	bloqueios,
	dataSelecionada,
	onSelecionarData
}: Props) {
	return (
		<div className="grid grid-cols-7 w-fit">
			{dias.map((dia) => {
				const dataDia = [
					dia.data.getFullYear(),
					String(dia.data.getMonth() + 1).padStart(2, "0"),
					String(dia.data.getDate()).padStart(2, "0"),
				].join("-")

				const eventosDoDia = eventos.filter(
					(evento) => evento.data === dataDia
				)

				const bloqueioDoDia = bloqueios.find(
					(bloqueio) => bloqueio.data === dataDia
				)

				return (
					<CalendarioCelula
						key={dia.data.toISOString()}
						dia={dia}
						eventos={eventosDoDia}
						bloqueio={bloqueioDoDia}
						onSelecionarData={onSelecionarData}
						dataSelecionada={dataSelecionada}
					/>
				)
			})}
		</div>
	)
}