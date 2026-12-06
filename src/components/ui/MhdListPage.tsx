import { useMemo, useState } from 'react';

import { MhdButton } from './MhdButton';
import { MhdStatusPill } from './MhdStatusPill';
import type { MhdListColumn, MhdListPageProps, MhdListRow, MhdListStage } from './mhdListTypes';

type View = 'all' | MhdListStage;
type SortKey = string;
type Filters = { keyword: string; stages: MhdListStage[]; owner: string; month: string };

const stageLabels: Record<MhdListStage, string> = {
  act: 'Needs attention',
  open: 'Open',
  done: 'Done',
};

const defaultColumns: MhdListColumn[] = [
  { key: 'name', label: 'Name', link: true },
  { key: 'detail', label: 'Detail' },
  { key: 'stage', label: 'Status', kind: 'status' },
  { key: 'date', label: 'Date' },
  { key: 'owner', label: 'Owner' },
];

const initialFilters: Filters = { keyword: '', stages: [], owner: '', month: '' };
const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function stageCount(rows: MhdListRow[], stage: MhdListStage) {
  return rows.filter((row) => row.stage === stage).length;
}

function sortValue(row: MhdListRow, key: string): string {
  if (row.sortCells?.[key] !== undefined) return row.sortCells[key];
  if (row.cells?.[key] !== undefined) return row.cells[key];
  if (key === 'status') return row.statusLabel;
  return String((row as Record<string, unknown>)[key] ?? '');
}

function cellText(row: MhdListRow, key: string): string {
  if (row.cells) return row.cells[key] ?? '—';
  return String((row as Record<string, unknown>)[key] ?? '');
}

function monthValue(date: string) {
  return date.slice(0, 2);
}

export function MhdListPage({
  title,
  rows,
  columns,
  isLoading,
  errorMessage,
  onOpenRow,
  onNew,
  onEditRow,
  hasNewAction,
  toolbar,
}: MhdListPageProps) {
  const tableColumns = columns ?? defaultColumns;
  const customColumns = columns !== undefined;
  const [view, setView] = useState<View>('all');
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [draftFilters, setDraftFilters] = useState<Filters>(initialFilters);
  const [filterOpen, setFilterOpen] = useState(false);
  const [columnsOpen, setColumnsOpen] = useState(false);
  const [hiddenColumns, setHiddenColumns] = useState<Record<string, boolean>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sort, setSort] = useState<{ key: SortKey; direction: 1 | -1 } | null>(null);

  const owners = useMemo(
    () => Array.from(new Set(rows.map((row) => row.owner).filter((owner) => owner !== '—'))).sort(),
    [rows],
  );
  const months = useMemo(
    () => Array.from(new Set(rows.map((row) => monthValue(row.date)))).sort(),
    [rows],
  );

  const visibleRows = useMemo(() => {
    const keyword = filters.keyword.trim().toLowerCase();
    const filtered = rows.filter((row) => {
      const matchesView = view === 'all' || row.stage === view;
      const matchesKeyword =
        !keyword ||
        (customColumns
          ? tableColumns.map((column) => cellText(row, column.key)).join(' ')
          : `${row.name} ${row.detail} ${row.owner}`
        )
          .toLowerCase()
          .includes(keyword);
      const matchesStage = !filters.stages.length || filters.stages.includes(row.stage);
      const matchesOwner = !filters.owner || row.owner === filters.owner;
      const matchesMonth = !filters.month || monthValue(row.date) === filters.month;
      return matchesView && matchesKeyword && matchesStage && matchesOwner && matchesMonth;
    });

    if (!sort) return filtered;
    return [...filtered].sort((a, b) => {
      const left = sortValue(a, sort.key);
      const right = sortValue(b, sort.key);
      return (left < right ? -1 : left > right ? 1 : 0) * sort.direction;
    });
  }, [customColumns, filters, rows, sort, tableColumns, view]);

  const viewRows = view === 'all' ? rows : rows.filter((row) => row.stage === view);

  const selectedRow = rows.find((row) => row.id === selectedId);
  const activeFilterCount =
    Number(Boolean(filters.keyword)) +
    Number(filters.stages.length > 0) +
    Number(Boolean(filters.owner)) +
    Number(Boolean(filters.month));

  const setColumn = (column: string) => {
    setHiddenColumns((current) => ({ ...current, [column]: !current[column] }));
  };

  const changeSort = (key: SortKey) => {
    setSort((current) =>
      current?.key === key
        ? { key, direction: current.direction === 1 ? -1 : 1 }
        : { key, direction: 1 },
    );
  };

  const sortMark = (key: SortKey) =>
    sort?.key === key ? (sort.direction === 1 ? ' ▲' : ' ▼') : '';

  const openFilters = () => {
    setDraftFilters(filters);
    setFilterOpen(true);
  };

  const clearFilters = () => {
    setFilters(initialFilters);
    setDraftFilters(initialFilters);
    setFilterOpen(false);
  };

  const toggleDraftStage = (stage: MhdListStage) => {
    setDraftFilters((current) => ({
      ...current,
      stages: current.stages.includes(stage)
        ? current.stages.filter((item) => item !== stage)
        : [...current.stages, stage],
    }));
  };

  const shownColumns = tableColumns.filter((column) => column.link || !hiddenColumns[column.label]);

  return (
    <div className="view">
      <div className="tool">
        <h3>
          {title}{' '}
          <i>
            {visibleRows.length} of {viewRows.length}
          </i>
        </h3>
        {toolbar}
        <span className="cw">
          <MhdButton variant="ghost" onClick={() => setColumnsOpen((open) => !open)}>
            Columns
          </MhdButton>
          {columnsOpen && (
            <div className="colmenu">
              {tableColumns
                .filter((column) => !column.link)
                .map((column) => column.label)
                .map((column) => (
                  <label key={column}>
                    <input
                      type="checkbox"
                      checked={!hiddenColumns[column]}
                      onChange={() => setColumn(column)}
                    />{' '}
                    {column}
                  </label>
                ))}
            </div>
          )}
        </span>
        <MhdButton className="fbtn" onClick={openFilters} aria-haspopup="dialog">
          Filters{activeFilterCount > 0 && <span className="fcnt">{activeFilterCount}</span>}
        </MhdButton>
        {hasNewAction && (
          <MhdButton className="a" onClick={onNew}>
            New
          </MhdButton>
        )}
      </div>
      <div className="vrow" role="tablist" aria-label="Filters">
        {(
          [
            ['all', 'All'],
            ['act', 'Needs attention'],
            ['open', 'Open'],
            ['done', 'Done'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={view === key}
            className={view === key ? 'on' : ''}
            onClick={() => setView(key)}
          >
            {label}
            <i>{key === 'all' ? rows.length : stageCount(rows, key)}</i>
          </button>
        ))}
      </div>
      <div className="scr">
        {isLoading ? (
          <div className="mu">Loading…</div>
        ) : errorMessage ? (
          <div className="mu">{errorMessage}</div>
        ) : (
          <table className="tb">
            <thead>
              <tr>
                <th className="rn">#</th>
                {shownColumns.map((column) => (
                  <th
                    key={column.key}
                    className={`c-${column.label.replace(/\s+/g, '')}`}
                    style={column.width ? { width: column.width } : undefined}
                    onClick={() => changeSort(column.key)}
                  >
                    {column.label}
                    {sortMark(column.key)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleRows.length ? (
                visibleRows.map((row, index) => (
                  <tr
                    key={row.id}
                    className={row.id === selectedId ? 'on' : ''}
                    onClick={() => setSelectedId(row.id)}
                  >
                    <td className="rn">{index + 1}.</td>
                    {shownColumns.map((column) => {
                      const cls = `c-${column.label.replace(/\s+/g, '')}`;
                      if (column.kind === 'status') {
                        return (
                          <td key={column.key} className={cls}>
                            <MhdStatusPill tone={row.stage}>{row.statusLabel}</MhdStatusPill>
                          </td>
                        );
                      }
                      if (column.link) {
                        return (
                          <td
                            key={column.key}
                            className={`nm ${cls}`}
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedId(row.id);
                              onOpenRow(row.id);
                            }}
                            onDoubleClick={(event) => {
                              event.stopPropagation();
                              onEditRow?.(row.id);
                            }}
                          >
                            {cellText(row, column.key)}
                          </td>
                        );
                      }
                      return (
                        <td key={column.key} className={`mu ${cls}`}>
                          {cellText(row, column.key)}
                        </td>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={shownColumns.length + 1} className="empty">
                    No records match.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
      <div className="sb">
        <span>
          {visibleRows.length} of {viewRows.length} rows · {stageCount(visibleRows, 'act')} need
          attention · {stageCount(visibleRows, 'done')} done
        </span>
        <span>Double-click a name to edit · click a header to sort</span>
        <span>{selectedRow ? selectedRow.name : 'No selection'}</span>
      </div>
      {filterOpen && (
        <div
          className="mod"
          onClick={(event) => event.target === event.currentTarget && setFilterOpen(false)}
        >
          <div className="fmc" role="dialog" aria-modal="true" aria-label={`Filter ${title}`}>
            <div className="fmh">
              <h2>Filter {title}</h2>
              <button
                type="button"
                className="x"
                aria-label="Close"
                onClick={() => setFilterOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="fmb">
              <label className="ff">
                <span>Keyword</span>
                <input
                  type="text"
                  value={draftFilters.keyword}
                  placeholder="Name, detail, owner…"
                  onChange={(event) =>
                    setDraftFilters((current) => ({ ...current, keyword: event.target.value }))
                  }
                />
              </label>
              <fieldset className="ff">
                <legend>Status</legend>
                <div className="chk">
                  {(Object.keys(stageLabels) as MhdListStage[]).map((stage) => (
                    <label key={stage}>
                      <input
                        type="checkbox"
                        checked={draftFilters.stages.includes(stage)}
                        onChange={() => toggleDraftStage(stage)}
                      />{' '}
                      {stageLabels[stage]}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="ff">
                <span>Owner</span>
                <select
                  value={draftFilters.owner}
                  onChange={(event) =>
                    setDraftFilters((current) => ({ ...current, owner: event.target.value }))
                  }
                >
                  <option value="">All owners</option>
                  {owners.map((owner) => (
                    <option key={owner} value={owner}>
                      {owner}
                    </option>
                  ))}
                </select>
              </label>
              <label className="ff">
                <span>Month</span>
                <select
                  value={draftFilters.month}
                  onChange={(event) =>
                    setDraftFilters((current) => ({ ...current, month: event.target.value }))
                  }
                >
                  <option value="">Any month</option>
                  {months.map((month) => (
                    <option key={month} value={month}>
                      {monthNames[Number(month) - 1]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="fmf">
              <MhdButton onClick={clearFilters}>Clear All</MhdButton>
              <span className="sp" />
              <MhdButton onClick={() => setFilterOpen(false)}>Cancel</MhdButton>
              <MhdButton
                variant="primary"
                onClick={() => {
                  setFilters(draftFilters);
                  setFilterOpen(false);
                }}
              >
                Apply Filters
              </MhdButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
