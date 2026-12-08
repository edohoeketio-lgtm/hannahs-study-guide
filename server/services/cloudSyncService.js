import { get, put } from '@vercel/blob';

const STATE_PATH = 'hannah-state.json';

function hasBlobToken() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export async function loadCloudState() {
  if (!hasBlobToken()) {
    return { cloudEnabled: false, state: null };
  }

  try {
    const result = await get(STATE_PATH, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return { cloudEnabled: true, state: null };
    }
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    return { cloudEnabled: true, state: parsed };
  } catch (err) {
    // BlobNotFoundError on first run is expected
    return { cloudEnabled: true, state: null };
  }
}

export async function saveCloudState(partial) {
  if (!hasBlobToken()) {
    return { cloudEnabled: false, state: null };
  }

  const current = (await loadCloudState()).state || {};
  const next = {
    ...current,
    ...partial,
    updatedAt: new Date().toISOString(),
  };

  await put(STATE_PATH, JSON.stringify(next), {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
  });

  return { cloudEnabled: true, state: next };
}
