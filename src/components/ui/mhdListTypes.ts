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

export type MhdListRow = {
  id: string;
  name: string;
  detail: string;
  statusLabel: string;
  stage: MhdListStage;
  date: string;
  owner: string;
};

export type MhdListPageProps = {
  title: string;
  rows: MhdListRow[];
  isLoading: boolean;
  errorMessage: string | null;
  onOpenRow: (id: string) => void;
  onNew: () => void;
  onEditRow?: (id: string) => void;
  hasNewAction: boolean;
};
