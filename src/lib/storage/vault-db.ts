import { StudioVaultItem, GenerationResult } from "../types/studio";

const DB_NAME = "imagine_db";
const DB_VERSION = 1;
const STORE_NAME = "imagine_vault_v1";
const MAX_VAULT_ITEMS = 100;

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB is not supported in this environment"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
        store.createIndex("mode", "mode", { unique: false });
        store.createIndex("providerId", "providerId", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Saves a generation result into the Vault, maintaining lineage versions and enforcing LRU limits.
 */
export async function saveToVault(
  item: GenerationResult,
  parentId?: string
): Promise<StudioVaultItem> {
  try {
    const db = await openDB();

    // Check parent version if applicable
    let version = 1;
    if (parentId) {
      const parent = await getVaultItem(parentId);
      if (parent) {
        version = (parent.version || 1) + 1;
      }
    }

    const vaultItem: StudioVaultItem = {
      ...item,
      parentId,
      version,
    };

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(vaultItem);

    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });

    // Enforce safe LRU ceiling (max 100 items)
    await pruneVault(MAX_VAULT_ITEMS);

    return vaultItem;
  } catch (err) {
    console.warn("Vault persistence failed:", err);
    return { ...item, version: 1 };
  }
}

/**
 * Retrieves all vault items sorted from newest to oldest.
 */
export async function getVaultItems(): Promise<StudioVaultItem[]> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const index = store.index("createdAt");
    const request = index.getAll();

    const items: StudioVaultItem[] = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });

    // Return in reverse chronological order (newest first)
    return items.reverse();
  } catch {
    return [];
  }
}

/**
 * Gets a single vault item by ID.
 */
export async function getVaultItem(id: string): Promise<StudioVaultItem | null> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const request = store.get(id);

    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } catch {
    return null;
  }
}

/**
 * Deletes a vault item by ID.
 */
export async function deleteFromVault(id: string): Promise<boolean> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);

    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return false;
  }
}

/**
 * Clears all items in the vault.
 */
export async function clearVault(): Promise<boolean> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.clear();

    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return false;
  }
}

/**
 * Prunes oldest vault items when exceeding limit.
 */
async function pruneVault(maxItems: number): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const index = store.index("createdAt");
    const countRequest = store.count();

    const count: number = await new Promise((resolve) => {
      countRequest.onsuccess = () => resolve(countRequest.result);
      countRequest.onerror = () => resolve(0);
    });

    if (count > maxItems) {
      const excess = count - maxItems;
      const cursorRequest = index.openCursor(); // Oldest first
      let deleted = 0;

      cursorRequest.onsuccess = (e) => {
        const cursor = (e.target as IDBRequest).result as IDBCursorWithValue;
        if (cursor && deleted < excess) {
          cursor.delete();
          deleted++;
          cursor.continue();
        }
      };
    }
  } catch {
    // Silent fail on pruning
  }
}
