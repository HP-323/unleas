import type { FC } from 'react';
import { Table as MUITable, type TableProps } from '@mui/material';

export const Table: FC<
    TableProps & {
        rowHeight?: 'auto' | 'dense' | 'standard' | 'compact' | number;
    }
> = ({ rowHeight = 'auto', ...props }) => (
    <MUITable
        sx={{
            position: 'relative',
            borderRadius: (theme) => theme.shape.borderRadiusLarge,
            overflow: 'hidden',
            '& tbody tr': {
                height: (theme) =>
                    ({
                        auto: 'auto',
                        standard: theme.shape.tableRowHeight,
                        compact: theme.shape.tableRowHeightCompact,
                        dense: theme.shape.tableRowHeightDense,
                    })[rowHeight] ?? rowHeight,
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                    backgroundColor: (theme) => theme.palette.table.rowHover,
                    transform: 'scale(1.002)',
                },
                '&:active': {
                    backgroundColor: (theme) => theme.palette.action.selected,
                },
            },
            '& tbody td': {
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                    backgroundColor: 'inherit',
                },
            },
        }}
        {...props}
    />
);
