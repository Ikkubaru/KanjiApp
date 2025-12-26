export async function GET() {
  try {
    const res = await fetch(
      'https://kanjiapi.dev/v1/kanji/jlpt-3'
    );

    if (!res.ok) {
      return Response.json([]);
    }

    const allKanji = (await res.json()) as string[];

    const LIMIT = 150;

    return Response.json(allKanji.slice(0, LIMIT));
  } catch {
    return Response.json([]);
  }
}
