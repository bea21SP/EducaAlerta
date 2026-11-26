// Consulta CKAN em JavaScript puro para buscar as escolas municipais do Recife (RPA 2 e RPA 3 - Zona Norte)
export async function buscarEscolasZonaNorteRecife() {
  const resourceId = "5e7d8579-ac3c-432f-a4b0-cf9cb7281915";
  const url = `https://dados.recife.pe.gov.br/api/3/action/datastore_search?resource_id=${resourceId}&limit=1000`;
  const resp = await fetch(url);
  const json = await resp.json();
  if (!json.success) return [];
  return json.result.records.filter(r => String(r.rpa) === "2" || String(r.rpa) === "3");
}