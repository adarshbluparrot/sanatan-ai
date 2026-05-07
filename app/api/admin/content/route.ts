import { NextRequest, NextResponse } from 'next/server';
import { put, head, list } from '@vercel/blob';
import fs from 'fs';
import path from 'path';

const IS_VERCEL  = !!process.env.BLOB_READ_WRITE_TOKEN;
const BLOB_EN    = 'sanatan-content/en.json';
const BLOB_HI    = 'sanatan-content/hi.json';
const LOCAL_DIR  = path.join(process.cwd(), 'messages');

function checkAuth(req: NextRequest): boolean {
  const token = req.headers.get('x-admin-token');
  return token === (process.env.ADMIN_PASSWORD || 'sanatan2025');
}

/* ── Read helpers ──────────────────────────────────────────── */
async function readLocal(file: string) {
  return JSON.parse(fs.readFileSync(path.join(LOCAL_DIR, file), 'utf-8'));
}

async function readBlob(blobPath: string) {
  try {
    const { blobs } = await list({ prefix: blobPath });
    const match = blobs.find(b => b.pathname === blobPath);
    if (!match) return null;
    const res = await fetch(match.url);
    return res.json();
  } catch { return null; }
}

/* ── Write helpers ─────────────────────────────────────────── */
async function writeLocal(file: string, data: any) {
  fs.writeFileSync(path.join(LOCAL_DIR, file), JSON.stringify(data, null, 2), 'utf-8');
}

async function writeBlob(blobPath: string, data: any) {
  await put(blobPath, JSON.stringify(data, null, 2), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: false,
  });
}

/* ── GET ───────────────────────────────────────────────────── */
export async function GET(req: NextRequest) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    let en, hi;
    if (IS_VERCEL) {
      en = await readBlob(BLOB_EN);
      hi = await readBlob(BLOB_HI);
      // Fall back to bundled messages if blob not seeded yet
      if (!en) en = await readLocal('en.json');
      if (!hi) hi = await readLocal('hi.json');
    } else {
      en = await readLocal('en.json');
      hi = await readLocal('hi.json');
    }
    return NextResponse.json({ en, hi });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to read content' }, { status: 500 });
  }
}

/* ── POST ──────────────────────────────────────────────────── */
export async function POST(req: NextRequest) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { en, hi } = await req.json();
    if (!en || !hi) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });

    if (IS_VERCEL) {
      await Promise.all([writeBlob(BLOB_EN, en), writeBlob(BLOB_HI, hi)]);
    } else {
      writeLocal('en.json', en);
      writeLocal('hi.json', hi);
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to save content' }, { status: 500 });
  }
}
