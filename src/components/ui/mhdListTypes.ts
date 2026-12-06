import type { ReactNode } from 'react';

export type MhdListStage = 'act' | 'open' | 'done';

export type MhdRecordView = {
  id: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  stage: MhdListStage;
  overview: { label: string; value: ReactNode }[];
  nextStep?: string;
};

/** A table column. `status` renders the stage pill; `link` makes the cell open the record. */
export type MhdListColumn = {
  key: string;
  label: string;
  kind?: 'text' | 'status';
  link?: boolean;
  /** Optional column width (CSS), for columns that carry long text. */
  width?: string;
};

export type MhdListRow = {
  id: string;
  name: string;
  detail: string;
  statusLabel: string;
  stage: MhdListStage;
  date: string;
  owner: string;
  /** Cell text per column key; used when the page supplies `columns`. */
  cells?: Record<string, string>;
  /** Sort values per column key when they differ from the shown text (e.g. ISO dates). */
  sortCells?: Record<string, string>;
};

export type MhdListPageProps = {
  title: string;
  rows: MhdListRow[];
  /** Overrides the default Name/Detail/Status/Date/Owner columns. */
  columns?: MhdListColumn[];
  isLoading: boolean;
  errorMessage: string | null;
  onOpenRow: (id: string) => void;
  onNew: () => void;
  onEditRow?: (id: string) => void;
  hasNewAction: boolean;
  /** Extra controls shown in the title row, beside Columns and Filters (for example a company picker). */
  toolbar?: ReactNode;
};
