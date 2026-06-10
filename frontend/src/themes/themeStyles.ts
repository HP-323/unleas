import { makeStyles } from 'tss-react/mui';
import type { Theme } from '@mui/material';
import type { CSSProperties } from 'react';

export const focusable = (theme: Theme) => ({
    '&:focus-visible': {
        outline: 0,
        outlineStyle: 'solid',
        outlineWidth: 2,
        outlineOffset: 2,
        outlineColor: theme.palette.primary.main,
        borderRadius: '2px',
    },
});

export const transitions = {
    fast: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
    normal: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    slow: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
};

export const animateFadeIn = (duration: 'fast' | 'normal' | 'slow' = 'normal') => ({
    animation: `fadeIn ${transitions[duration]} ease-out`,
});

export const animateSlideInUp = (duration: 'fast' | 'normal' | 'slow' = 'normal') => ({
    animation: `slideInUp ${transitions[duration]} ease-out`,
});

export const animateSlideInRight = (duration: 'fast' | 'normal' | 'slow' = 'normal') => ({
    animation: `slideInRight ${transitions[duration]} ease-out`,
});

export const animateScaleIn = (duration: 'fast' | 'normal' | 'slow' = 'normal') => ({
    animation: `scaleIn ${transitions[duration]} ease-out`,
});

export const animatePulse = {
    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
};

export const animateBounce = {
    animation: 'bounce 1s infinite',
};

export const hoverScale = {
    transition: transitions.normal,
    '&:hover': {
        transform: 'scale(1.05)',
    },
};

export const hoverScaleSmall = {
    transition: transitions.fast,
    '&:hover': {
        transform: 'scale(1.02)',
    },
};

export const hoverElevate = (theme: Theme) => ({
    transition: transitions.normal,
    '&:hover': {
        boxShadow: theme.boxShadows.hover,
        transform: 'translateY(-2px)',
    },
});

export const cssAnimations = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes scaleIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.5;
        }
    }

    @keyframes bounce {
        0%, 100% {
            transform: translateY(-5%);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
        }
        50% {
            transform: translateY(0);
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
        }
    }

    @keyframes shimmer {
        0% {
            background-position: -200% 0;
        }
        100% {
            background-position: 200% 0;
        }
    }
`;

export const contentSpacingY = (theme: Theme) => ({
    '& > *': {
        marginTop: `${theme.spacing(1)} !important`,
        marginBottom: `${theme.spacing(1)} !important`,
    },
});

export const title = (theme: Theme) => ({
    fontSize: theme.fontSizes.mainHeader,
    fontWeight: 'bold',
    marginBottom: theme.spacing(1),
});

export const textCenter = {
    textAlign: 'center',
} as const;

export const textTruncated = {
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
} as const;

export const flexRow = {
    display: 'flex',
    alignItems: 'center',
} as const;

export const flexColumn = {
    display: 'flex',
    flexDirection: 'column',
} as const;

export const itemsCenter = {
    alignItems: 'center',
} as const;

export const relative = {
    position: 'relative',
} as const;

export const formTemplateSidebarWidth = '27.5rem';
export const defaultBorderRadius = (theme: Theme) => ({
    borderRadius: `${theme.shape.borderRadius}px`,
});

export const fadeInBottomStart = () => ({
    opacity: '0',
    position: 'fixed',
    right: '40px',
    bottom: '40px',
    transform: 'translateY(400px)',
});
export const fadeInBottomStartWithoutFixed: CSSProperties = {
    opacity: '0',
    right: '40px',
    bottom: '40px',
    transform: 'translateY(400px)',
    zIndex: 1400,
    position: 'fixed',
};
export const fadeInBottomEnter: CSSProperties = {
    transform: 'translateY(0)',
    opacity: '1',
    transition: 'transform 0.6s ease, opacity 1s ease',
};
export const fadeInBottomLeave: CSSProperties = {
    transform: 'translateY(400px)',
    opacity: '0',
    transition: 'transform 1.25s ease, opacity 1s ease',
};
export const fadeInTopStart = (_theme: Theme): CSSProperties => ({
    opacity: '0',
    position: 'fixed',
    transform: 'translateY(-400px)',
});
export const fadeInTopEnter: CSSProperties = {
    transform: 'translateY(100px)',
    opacity: '1',
    transition: 'transform 0.6s ease, opacity 1s ease',
};
export const fadeInTopLeave: CSSProperties = {
    transform: 'translateY(-400px)',
    opacity: '0',
    transition: 'transform 1.25s ease, opacity 1s ease',
};

/**
 * Please extract styles below into MUI fragments as shown above
 * @deprecated
 */
export const useThemeStyles = makeStyles()((theme) => ({
    focusable: {
        '&:focus-visible': {
            outline: 0,
            outlineStyle: 'solid',
            outlineWidth: 2,
            outlineOffset: 2,
            outlineColor: theme.palette.primary.main,
        },
    },
    contentSpacingY: {
        '& > *': {
            marginTop: '0.5rem !important',
            marginBottom: '0.5rem !important',
        },
    },
    divider: {
        margin: '1rem 0',
        backgroundColor: theme.palette.divider,
        height: '3px',
        width: '100%',
    },
    largeDivider: {
        margin: '2rem 0',
        backgroundColor: theme.palette.divider,
        height: '3px',
        width: '100%',
    },
    bold: {
        fontWeight: 'bold',
    },
    flexRow: {
        display: 'flex',
        alignItems: 'center',
    },
    flexColumn: {
        display: 'flex',
        flexDirection: 'column',
    },
    itemsCenter: {
        alignItems: 'center',
    },
    justifyCenter: {
        justifyContent: 'center',
    },
    flexWrap: {
        flexWrap: 'wrap',
    },
    textCenter: {
        textAlign: 'center',
    },
    fullWidth: {
        width: '100%',
    },
    fullHeight: {
        height: '100%',
    },
    title: {
        fontSize: theme.fontSizes.mainHeader,
        fontWeight: 'bold',
        marginBottom: '0.5rem',
    },
    error: {
        fontSize: theme.fontSizes.smallBody,
        color: theme.palette.error.main,
    },
}));
