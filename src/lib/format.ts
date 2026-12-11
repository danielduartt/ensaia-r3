const fuso = "America/Sao_Paulo";

// "T12:00" evita que o fuso horário jogue a data para o dia anterior
function paraData(iso: string): Date {
  return new Date(`${iso}T12:00:00`);
}

export function diaDoMes(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", timeZone: fuso }).format(paraData(iso));
}

export function mesCurto(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: fuso })
    .format(paraData(iso))
    .replace(".", "");
}

export function dataCurta(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit", timeZone: fuso })
    .format(paraData(iso))
    .replace(".", "");
}

export function dataPorExtenso(d: Date): string {
  const texto = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", timeZone: fuso }).format(d);
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function nomeDoTipo(tipo: "ensaio" | "apresentacao"): string {
  return tipo === "ensaio" ? "Ensaio" : "Apresentação";
}

export function formatarBpm(bpm: number | null): string {
  return bpm ? `${bpm} BPM` : "A definir";
}