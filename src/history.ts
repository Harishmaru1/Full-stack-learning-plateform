export function drafts(mode: string, body?: string): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("stackpath-editor", 1);
    request.onupgradeneeded = () =>
      request.result.createObjectStore("versions", { autoIncrement: true });
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result,
        tx = db.transaction("versions", "readwrite"),
        store = tx.objectStore("versions");
      const history = [];
      if (body !== undefined) store.add({ mode, body, at: Date.now() });
      const cursor = store.openCursor(null, "prev");
      cursor.onsuccess = () => {
        const c = cursor.result;
        if (!c) return;
        if (c.value.mode === mode) {
          if (history.length >= 10) c.delete();
          else history.push(c.value);
        }
        c.continue();
      };
      tx.oncomplete = () => {
        db.close();
        resolve(history);
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error);
      };
    };
  });
}
