import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Container,
    Box,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemText,
    ListItemButton,
    useTheme,
    useMediaQuery,
    Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const location = useLocation();
    const navigate = useNavigate();

    const appBarRef = useRef(null);

    const accent = theme.palette.action.active;

    const navItems = useMemo(
        () => [
            { name: 'Home', path: '/#home', section: 'home' },
            { name: 'About', path: '/#about', section: 'about' },
            { name: 'Reflective Journal', path: '/#reflective', section: 'reflective' },
            { name: 'Career Plan', path: '/#career', section: 'career' },
            { name: 'CV', path: '/#cv', section: 'cv' },
            { name: 'Certificates', path: '/#certificates', section: 'certificates' },
        ],
        [],
    );

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const isActive = (item) => activeSection === item.section;

    useEffect(() => {
        // Keep activeSection in sync for deep-links.
        if (location.hash) {
            const hashId = location.hash.replace('#', '');
            if (hashId) setActiveSection(hashId);
        } else if (location.pathname === '/') {
            setActiveSection('home');
        }
    }, [location.hash, location.pathname]);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 8);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useLayoutEffect(() => {
        const root = document.documentElement;

        const apply = () => {
            const height = appBarRef.current?.offsetHeight || (isMobile ? 64 : 76);
            root.style.setProperty('--navbar-height', `${height}px`);
        };

        apply();

        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(apply) : null;
        if (ro && appBarRef.current) ro.observe(appBarRef.current);

        window.addEventListener('resize', apply);
        return () => {
            window.removeEventListener('resize', apply);
            if (ro) ro.disconnect();
        };
    }, [isMobile]);

    const getScrollOffset = () => {
        const raw = getComputedStyle(document.documentElement).getPropertyValue('--navbar-height');
        const navbarHeight = Number.parseFloat(raw) || (isMobile ? 64 : 76);
        return navbarHeight + 16; // small breathing room below the sticky bar
    };

    const scrollToSection = (section) => {
        const element = document.getElementById(section);
        if (!element) return;
        const offset = getScrollOffset();
        const top = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };

    useEffect(() => {
        // Scroll-spy (stable): pick the section whose top is closest above the viewport.
        // This avoids IntersectionObserver edge-cases where the "wrong" section wins.
        const ids = navItems.map((x) => x.section);
        let rafId = 0;

        const getNavbarOffset = () => {
            // Use measured navbar height so behavior stays correct across breakpoints.
            return getScrollOffset() + 8;
        };

        const computeActive = () => {
            const offset = getNavbarOffset();
            const y = window.scrollY + offset;

            let current = 'home';
            let currentTop = -Infinity;

            for (const id of ids) {
                const el = document.getElementById(id);
                if (!el) continue;

                const top = el.getBoundingClientRect().top + window.scrollY;
                if (top <= y && top > currentTop) {
                    currentTop = top;
                    current = id;
                }
            }

            setActiveSection(current);
        };

        const onScrollOrResize = () => {
            if (rafId) return;
            rafId = window.requestAnimationFrame(() => {
                rafId = 0;
                computeActive();
            });
        };

        computeActive();
        window.addEventListener('scroll', onScrollOrResize, { passive: true });
        window.addEventListener('resize', onScrollOrResize);

        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', onScrollOrResize);
            window.removeEventListener('resize', onScrollOrResize);
        };
    }, [navItems, isMobile]);

    const handleNavClick = (section) => (e) => {
        // Make navigation reliable even if the hash doesn't change (e.g., clicking the same item twice)
        e.preventDefault();

        setMobileOpen(false);
        setActiveSection(section);

        const targetHash = `#${section}`;
        const isSameTarget = location.pathname === '/' && location.hash === targetHash;

        // If we're already on the same hash, the router won't fire a hash-change effect.
        // In that case, scroll manually.
        if (isSameTarget) {
            requestAnimationFrame(() => scrollToSection(section));
            return;
        }

        // Otherwise: update URL and let ScrollToTop handle scrolling.
        navigate({ pathname: '/', hash: targetHash });
    };

    const drawer = (
        <Box sx={{ px: 2, pt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 900, letterSpacing: '-0.02em' }}>
                    Pavathanya M.
                </Typography>
                <IconButton onClick={handleDrawerToggle} aria-label="close menu">
                    <MenuIcon />
                </IconButton>
            </Box>
            <Divider sx={{ borderColor: 'rgba(0,0,0,0.08)', mb: 1 }} />
            <List sx={{ py: 0 }}>
                {navItems.map((item) => (
                    <ListItem key={item.name} disablePadding>
                        <ListItemButton
                            component="a"
                            href={item.path}
                            onClick={handleNavClick(item.section)}
                            sx={{
                                my: 0.5,
                                borderRadius: 2,
                                textAlign: 'left',
                                justifyContent: 'flex-start',
                                fontWeight: isActive(item) ? 800 : 600,
                                backgroundColor: isActive(item) ? alpha(accent, 0.12) : 'transparent',
                                '&:hover': { backgroundColor: alpha(accent, 0.10) },
                            }}
                        >
                            <ListItemText
                                primary={item.name}
                                primaryTypographyProps={{ fontWeight: isActive(item) ? 800 : 600 }}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
                <ListItem disablePadding>
                    <ListItemButton
                        component="a"
                        href={'/print'}
                        onClick={() => { setMobileOpen(false); navigate('/print'); }}
                        sx={{ my: 0.5, borderRadius: 2 }}
                    >
                        <ListItemText primary={'Download Portfolio'} primaryTypographyProps={{ fontWeight: 700 }} />
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );

    return (
        <AppBar
            ref={appBarRef}
            component={motion.header}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            position="sticky"
            color="inherit"
            elevation={0}
            sx={{
                backdropFilter: 'blur(20px)',
                backgroundColor: scrolled ? alpha('#FFFFFF', 0.82) : alpha('#FFFFFF', 0.70),
                borderBottom: '1px solid rgba(0,0,0,0.06)',
                boxShadow: scrolled ? '0 8px 30px rgba(0,0,0,0.06)' : 'none',
            }}
        >
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        minHeight: { xs: 64, md: 76 },
                    }}
                >
                    <Typography
                        variant="h6"
                        component="button"
                        type="button"
                        onClick={(e) => handleNavClick('home')(e)}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            minHeight: 40,
                            fontWeight: 700,
                            color: 'text.primary',
                            textDecoration: 'none',
                            letterSpacing: '-0.02em',
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                            cursor: 'pointer',
                            textAlign: 'left',
                        }}
                    >
                        Pavathanya M.
                    </Typography>

                    {isMobile ? (
                        <>
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="end"
                                onClick={handleDrawerToggle}
                            >
                                <MenuIcon />
                            </IconButton>
                            <Drawer
                                anchor="right"
                                variant="temporary"
                                open={mobileOpen}
                                onClose={handleDrawerToggle}
                                ModalProps={{ keepMounted: true }}
                                sx={{
                                    display: { xs: 'block', md: 'none' },
                                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
                                }}
                            >
                                {drawer}
                            </Drawer>
                        </>
                    ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.name}
                                    component="a"
                                    href={item.path}
                                    onClick={handleNavClick(item.section)}
                                    aria-current={isActive(item) ? 'page' : undefined}
                                    sx={{
                                        textTransform: 'none',
                                        px: 2,
                                        py: 1,
                                        minHeight: 40,
                                        fontWeight: isActive(item) ? 800 : 600,
                                        color: isActive(item) ? 'text.primary' : 'text.secondary',
                                        backgroundColor: isActive(item) ? alpha(accent, 0.12) : 'transparent',
                                        border: '1px solid',
                                        borderColor: isActive(item) ? alpha(accent, 0.22) : 'transparent',
                                        transition: 'transform 160ms ease, background-color 160ms ease, border-color 160ms ease',
                                        '&:hover': {
                                            backgroundColor: alpha(accent, isActive(item) ? 0.16 : 0.10),
                                            color: 'text.primary',
                                            transform: 'translateY(-1px)',
                                            borderColor: alpha(accent, 0.22),
                                        },
                                    }}
                                >
                                    {item.name}
                                </Button>
                            ))}
                            <Button
                                variant="contained"
                                size="small"
                                onClick={() => navigate('/print')}
                                sx={{ ml: 1, minHeight: 40, textTransform: 'none', fontWeight: 800, px: 2.25 }}
                            >
                                Download Portfolio
                            </Button>
                        </Box>
                    )}
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Navbar;
