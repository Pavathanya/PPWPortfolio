import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#F5F5F0', // Soft off-white/beige
            light: '#FFFFFF',
            dark: '#E0E0D0',
            contrastText: '#333333',
        },
        secondary: {
            main: '#333333', // Charcoal
            light: '#555555',
            dark: '#111111',
            contrastText: '#FFFFFF',
        },
        action: {
            active: '#FF6A00', // Muted Gold accent
        },
        background: {
            default: '#FAFAFA',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#333333',
            secondary: '#666666',
        },
    },
    typography: {
        fontFamily: '"Poppins","Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '3.5rem',
            letterSpacing: '-0.02em',
            '@media (max-width:600px)': {
                fontSize: '2.5rem',
            },
        },
        h2: {
            fontWeight: 600,
            fontSize: '2.5rem',
        },
        h3: {
            fontWeight: 600,
            fontSize: '2rem',
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    padding: '10px 24px',
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: 'none',
                    },
                },
                sizeLarge: {
                    minHeight: 52,
                    padding: '12px 32px',
                    fontSize: '1rem',
                },
                containedPrimary: {
                    backgroundColor: '#333333', // Use charcoal for primary actions
                    color: '#FFFFFF',
                    '&:hover': {
                        backgroundColor: '#555555',
                    },
                },
                outlinedPrimary: {
                    borderColor: '#333333',
                    color: '#333333',
                    borderWidth: 2,
                    '&:hover': {
                        borderColor: '#555555',
                        borderWidth: 2,
                        backgroundColor: 'rgba(51, 51, 51, 0.05)',
                    },
                },
            },
        },
        MuiPaper: {
            defaultProps: {
                elevation: 0,
            },
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
    },
});

export default theme;
