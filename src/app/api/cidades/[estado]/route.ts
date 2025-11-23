import { NextResponse } from 'next/server';

export const runtime = 'edge';

type Municipio = {
  nome: string;
  codigo_ibge: string;
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ estado: string }> }
) {
  const { estado } = await params;

  // Validar sigla do estado
  const estadosValidos = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
    'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
    'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ];

  if (!estadosValidos.includes(estado.toUpperCase())) {
    return NextResponse.json(
      { error: 'Estado inválido' },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://brasilapi.com.br/api/ibge/municipios/v1/${estado.toUpperCase()}?providers=dados-abertos-br,gov,wikipedia`,
      {
        next: {
          revalidate: 604800 // Cache por 7 dias (cidades não mudam)
        }
      }
    );

    if (!response.ok) {
      throw new Error('Erro ao buscar municípios');
    }

    const municipios: Municipio[] = await response.json();

    // Ordenar alfabeticamente
    const municipiosOrdenados = municipios
      .map(m => m.nome)
      .sort((a, b) => a.localeCompare('pt-BR'));

    return NextResponse.json(municipiosOrdenados, {
      headers: {
        'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Erro ao buscar cidades:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar cidades' },
      { status: 500 }
    );
  }
}
