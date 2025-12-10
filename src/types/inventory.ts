export interface Component {
  id: string;
  description: string;
  designator: string;
  mfgPn: string;
  labStock: number;
  // Google Sheets reference
  sheetRow?: number;
}

export interface Version {
  id: string;
  name: string;
  components: Component[];
  // Google Sheets reference
  sheetName?: string;
}

export interface Project {
  id: string;
  name: string;
  versions: Version[];
  // Google Sheets reference
  spreadsheetId?: string;
}

export interface InventoryMovement {
  id: string;
  componentId: string;
  projectId: string;
  versionId: string;
  type: 'add' | 'deduct';
  quantity: number;
  timestamp: Date;
  notes?: string;
}

// Google Sheets configuration
export interface GoogleSheetsConfig {
  spreadsheetId: string;
  sheetName: string;
  // Column mappings (0-indexed)
  columns: {
    projectVersion: number; // A = 0
    description: number;    // B = 1
    designator: number;     // C = 2
    mfgPn: number;          // D = 3
    labStock: number;       // H = 7
  };
  startRow: number; // Data starts from row 2 (index 1)
}
