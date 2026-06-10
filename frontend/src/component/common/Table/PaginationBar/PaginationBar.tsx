import type React from 'react';
import { Box, Typography, Button, styled } from '@mui/material';
import { ConditionallyRender } from '../../ConditionallyRender/ConditionallyRender.tsx';
import ArrowRight from 'assets/icons/arrowRight.svg?react';
import ArrowLeft from 'assets/icons/arrowLeft.svg?react';
import { PAGINATION_OPTIONS } from 'utils/paginationConfig';

const StyledPaginationButton = styled(Button)(({ theme }) => ({
    padding: `0 ${theme.spacing(1.5)}`,
    minWidth: 'auto',
    minHeight: theme.spacing(8),
    borderRadius: theme.shape.borderRadiusMedium,
    borderWidth: '2px',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
        transform: 'scale(1.05)',
        backgroundColor: `${theme.palette.primary.main}10`,
    },
    '&:active': {
        transform: 'scale(0.98)',
    },
    '& svg': {
        width: theme.spacing(3),
        height: theme.spacing(3),
    },
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
    color: theme.palette.text.secondary,
    fontSize: theme.fontSizes.smallerBody,
    fontWeight: theme.typography.fontWeightMedium,
}));

const StyledTypographyPageText = styled(Typography)(({ theme }) => ({
    marginLeft: theme.spacing(3),
    marginRight: theme.spacing(3),
    color: theme.palette.text.secondary,
    fontSize: theme.fontSizes.smallerBody,
    fontWeight: theme.typography.fontWeightMedium,
}));

const StyledBoxContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: theme.spacing(3),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadiusLarge,
    boxShadow: theme.boxShadows.card,
    border: `1px solid ${theme.palette.divider}`,
}));

const StyledCenterBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: 0,
});

const StyledSelect = styled('select')(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    border: `2px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadiusMedium,
    padding: theme.spacing(1, 2),
    fontSize: theme.fontSizes.smallBody,
    marginLeft: theme.spacing(1),
    color: theme.palette.text.primary,
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='${encodeURIComponent(theme.palette.text.secondary)}' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
    backgroundPosition: 'right 0.5rem center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '1.5em 1.5em',
    paddingRight: theme.spacing(4),
    '&:hover': {
        borderColor: theme.palette.primary.main,
    },
    '&:focus': {
        outline: 'none',
        borderColor: theme.palette.primary.main,
        boxShadow: `0 0 0 3px ${theme.palette.primary.main}20`,
    },
}));

interface PaginationBarProps {
    totalItems?: number;
    pageIndex: number;
    pageSize: number;
    fetchPrevPage: () => void;
    fetchNextPage: () => void;
    setPageLimit: (limit: number) => void;
}

export const PaginationBar: React.FC<PaginationBarProps> = ({
    totalItems,
    pageSize,
    pageIndex = 0,
    fetchPrevPage,
    fetchNextPage,
    setPageLimit,
}) => {
    const itemRange =
        totalItems !== undefined && pageSize && totalItems > 1
            ? `${pageIndex * pageSize + 1}-${Math.min(
                  totalItems,
                  (pageIndex + 1) * pageSize,
              )}`
            : totalItems;
    const pageCount =
        totalItems !== undefined ? Math.ceil(totalItems / pageSize) : 1;
    const hasPreviousPage = pageIndex > 0;
    const hasNextPage = totalItems !== undefined && pageIndex < pageCount - 1;

    return (
        <StyledBoxContainer>
            <StyledTypography>
                {totalItems !== undefined
                    ? `Showing ${itemRange} item${
                          totalItems !== 1 ? 's' : ''
                      } out of ${totalItems}`
                    : ' '}
            </StyledTypography>
            <StyledCenterBox>
                <ConditionallyRender
                    condition={hasPreviousPage}
                    show={
                        <StyledPaginationButton
                            variant='outlined'
                            color='primary'
                            onClick={fetchPrevPage}
                        >
                            <ArrowLeft />
                        </StyledPaginationButton>
                    }
                />
                <StyledTypographyPageText>
                    Page {pageIndex + 1} of {pageCount}
                </StyledTypographyPageText>
                <ConditionallyRender
                    condition={hasNextPage}
                    show={
                        <StyledPaginationButton
                            onClick={fetchNextPage}
                            variant='outlined'
                            color='primary'
                        >
                            <ArrowRight />
                        </StyledPaginationButton>
                    }
                />
            </StyledCenterBox>
            <StyledCenterBox>
                <StyledTypography>Show rows</StyledTypography>

                {/* We are using the native select element instead of the Material-UI Select
                component due to an issue with Material-UI's Select. When the Material-UI
                Select dropdown is opened, it temporarily removes the scrollbar,
                causing the page to jump. This can be disorienting for users.
                The native select does not have this issue,
                as it does not affect the scrollbar when opened.
                Therefore, we use the native select to provide a better user experience.
                */}
                <StyledSelect
                    value={pageSize}
                    onChange={(event: React.ChangeEvent<HTMLSelectElement>) =>
                        setPageLimit(Number(event.target.value))
                    }
                >
                    {PAGINATION_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </StyledSelect>
            </StyledCenterBox>
        </StyledBoxContainer>
    );
};
