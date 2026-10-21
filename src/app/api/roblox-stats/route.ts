import { robloxWorlds } from '@/contants/robloxWorlds';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const ids = robloxWorlds.map(world => world.universeId).join(',');
        const response = await fetch(`https://games.roblox.com/v1/games?universeIds=${ids}`, {
            next: { revalidate: 600 },
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error('Roblox stats unavailable');
        const payload = await response.json();
        if (!Array.isArray(payload.data)) throw new Error('Invalid Roblox response');
        const visits: Record<string, number> = {};
        for (const world of robloxWorlds) {
            const game = payload.data.find((item: { id: number }) => item.id === world.universeId);
            if (Number.isSafeInteger(game?.visits) && game.visits >= 0) visits[world.id] = game.visits;
        }
        return NextResponse.json({ visits }, {
            headers: { 'Cache-Control': 'public, max-age=60, s-maxage=600' },
        });
    } catch {
        return NextResponse.json({ error: 'Roblox visit counts are temporarily unavailable.' }, {
            status: 503, headers: { 'Cache-Control': 'no-store' },
        });
    }
}
