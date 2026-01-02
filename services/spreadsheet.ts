
/**
 * Spreadsheet integration service.
 * Note: Authentication and personal keys have been removed per user request.
 */

const SHEET_ID = '1wAZzVAgTkv2SXe-qfVLvjQ3LAXxZB_E6QzdBQ-Xz6l0';
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv`;

export const fetchPublicData = async (): Promise<any[]> => {
  try {
    const response = await fetch(CSV_URL);
    const text = await response.text();
    const rows = text.split(/\r?\n/).map(row => {
      const result = [];
      let current = '';
      let inQuotes = false;
      for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (char === '"') inQuotes = !inQuotes;
        else if (char === ',' && !inQuotes) {
          result.push(current);
          current = '';
        } else {
          current += char;
        }
      }
      result.push(current);
      return result;
    });
    return rows;
  } catch (error) {
    console.error("Failed to fetch data:", error);
    return [];
  }
};
