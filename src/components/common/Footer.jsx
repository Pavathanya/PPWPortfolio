import React, { useMemo, useState } from 'react';
import {
    Box,
    Container,
    Typography,
    IconButton,
    Stack,
    Grid,
    Button,
    Divider,
    Link as MuiLink,
    InputBase,
    Paper,
} from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import SendIcon from '@mui/icons-material/Send';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import FacebookIcon from '@mui/icons-material/Facebook';
import { FaBehance } from 'react-icons/fa';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
    const [email, setEmail] = useState('');

    const navItems = useMemo(
        () => [
            { label: 'Home', to: '/#home' },
            { label: 'About', to: '/#about' },
            { label: 'CV', to: '/#cv' },
            { label: 'Certificates', to: '/#certificates' },
        ],
        [],
    );

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        setEmail('');
    };

    return (
        <Box component="footer" sx={{ mt: 'auto' }}>
            <Box
                sx={{
                    bgcolor: '#484847',
                    color: 'white',
                    borderTopLeftRadius: { xs: 18, md: 28 },
                    borderTopRightRadius: { xs: 18, md: 28 },
                    overflow: 'hidden',
                }}
            >
                <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
                    {/* Header / CTA */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: { xs: 'flex-start', md: 'center' },
                            justifyContent: 'space-between',
                            flexDirection: { xs: 'column', md: 'row' },
                            gap: 3,
                            mb: 4,
                        }}
                    >
                        <Typography variant="h4" fontWeight={900} sx={{ lineHeight: 1.1 }}>
                            Let’s <Box component="span" sx={{ color: 'action.active' }}>Connect</Box> there
                        </Typography>

                        <Button
                            component={RouterLink}
                            to="/#about"
                            variant="contained"
                            size="large"
                            endIcon={<ArrowOutwardIcon />}
                            sx={{
                                bgcolor: 'action.active',
                                color: '#1f1f1f',
                                '&:hover': { bgcolor: 'action.active', opacity: 0.9 },
                            }}
                        >
                            View All My Work
                        </Button>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mb: { xs: 5, md: 6 } }} />

                    {/* Main columns */}
                    <Grid container spacing={{ xs: 5, md: 6 }}>
                        {/* Brand + socials */}
                        <Grid item xs={12} md={4}>
                            <Stack spacing={2.5}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Box
                                        sx={{
                                            width: 44,
                                            height: 44,
                                            borderRadius: 2,
                                            bgcolor: 'rgba(255,255,255,0.06)',
                                            display: 'grid',
                                            placeItems: 'center',
                                            border: '1px solid rgba(255,255,255,0.10)',
                                        }}
                                    >
                                        <Typography fontWeight={900} sx={{ letterSpacing: '-0.03em' }}>
                                            PM
                                        </Typography>
                                    </Box>
                                    <Typography variant="h6" fontWeight={800}>
                                        Pavathanya
                                    </Typography>
                                </Box>

                                <Typography variant="body2" sx={{ opacity: 0.75, lineHeight: 1.9, maxWidth: 360 }}>
                                    Designing human-centered digital experiences with clarity, consistency, and empathy.
                                </Typography>

                                <Stack direction="row" spacing={1.25}>
                                    {[
                                    {
                                        label: 'LinkedIn',
                                        href: 'https://www.linkedin.com/in/pavathanyamanoharan',
                                        icon: <LinkedInIcon fontSize="small" />,
                                    },
                                        {
                                            label: 'Behance',
                                            href: 'https://www.behance.net/pavathamanohar1',
                                            icon: <FaBehance size={18} />,
                                        },
                                    {
                                        label: 'GitHub',
                                        href: 'https://github.com/Pavathanya',
                                        icon: <GitHubIcon fontSize="small" />,
                                    }].map((item) => (
                                        <IconButton
                                            key={item.label}
                                            aria-label={item.label}
                                            href={item.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            size="small"
                                            sx={{
                                                color: 'white',
                                                border: '1px solid rgba(255,255,255,0.12)',
                                                bgcolor: 'rgba(255,255,255,0.04)',
                                                '&:hover': { bgcolor: 'rgba(255,255,255,0.10)', borderColor: 'rgba(255,255,255,0.22)' },
                                            }}
                                        >
                                            {item.icon}
                                        </IconButton>
                                    ))}
                                </Stack>
                            </Stack>
                        </Grid>

                        {/* Navigation */}
                        <Grid item xs={12} sm={6} md={2.5}>
                            <Typography variant="subtitle2" sx={{ color: 'action.active', letterSpacing: 1.2, mb: 2, fontWeight: 800 }}>
                                Navigation
                            </Typography>
                            <Stack spacing={1.25}>
                                {navItems.map((item) => (
                                    <MuiLink
                                        key={item.label}
                                        component={RouterLink}
                                        to={item.to}
                                        underline="none"
                                        sx={{ color: 'rgba(255,255,255,0.80)', '&:hover': { color: 'white' }, fontSize: 14 }}
                                    >
                                        {item.label}
                                    </MuiLink>
                                ))}
                            </Stack>
                        </Grid>

                        {/* Contact */}
                        <Grid item xs={12} sm={6} md={2.5}>
                            <Typography variant="subtitle2" sx={{ color: 'action.active', letterSpacing: 1.2, mb: 2, fontWeight: 800 }}>
                                Contact
                            </Typography>
                            <Stack spacing={1.25}>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                    +94 76 455 1437
                                </Typography>
                                <MuiLink
                                    href="mailto:pavathanyamanoharan@gmail.com"
                                    underline="none"
                                    sx={{ color: 'rgba(255,255,255,0.80)', '&:hover': { color: 'white' }, fontSize: 14 }}
                                >
                                    pavathanyamanoharan@gmail.com
                                </MuiLink>
                                <Typography variant="body2" sx={{ opacity: 0.8, lineHeight: 1.8 }}>
                                    jaffna,Sri Lanka.
                                </Typography>
                            </Stack>
                        </Grid>

                        {/* Newsletter */}
                        <Grid item xs={12} md={3}>
                            <Typography variant="subtitle2" sx={{ color: 'action.active', letterSpacing: 1.2, mb: 2, fontWeight: 800 }}>
                                Get the latest information
                            </Typography>

                            <Paper
                                component="form"
                                onSubmit={handleNewsletterSubmit}
                                sx={{
                                    p: 0.5,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    bgcolor: 'rgba(255,255,255,0.10)',
                                    border: '1px solid rgba(255,255,255,0.14)',
                                    borderRadius: 2,
                                }}
                            >
                                <Box sx={{ pl: 1.25, display: 'flex', alignItems: 'center', color: 'rgba(255,255,255,0.75)' }}>
                                    <EmailOutlinedIcon fontSize="small" />
                                </Box>
                                <InputBase
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email address"
                                    inputProps={{ 'aria-label': 'email address' }}
                                    sx={{
                                        color: 'white',
                                        flex: 1,
                                        px: 0.5,
                                        '& input::placeholder': { color: 'rgba(255,255,255,0.65)', opacity: 1 },
                                    }}
                                />
                                <IconButton
                                    type="submit"
                                    aria-label="subscribe"
                                    sx={{
                                        bgcolor: 'action.active',
                                        color: '#1f1f1f',
                                        borderRadius: 1.5,
                                        width: 44,
                                        height: 44,
                                        '&:hover': { bgcolor: 'action.active', opacity: 0.9 },
                                    }}
                                >
                                    <SendIcon fontSize="small" />
                                </IconButton>
                            </Paper>

                            <Typography variant="caption" sx={{ display: 'block', mt: 1.5, opacity: 0.65, lineHeight: 1.6 }}>
                                Newsletter form is UI-only (no backend) for now.
                            </Typography>
                        </Grid>
                    </Grid>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mt: { xs: 5, md: 6 } }} />

                    {/* Bottom bar */}
                    <Box
                        sx={{
                            pt: 3,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexDirection: { xs: 'column', md: 'row' },
                            gap: 1.5,
                        }}
                    >
                        <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            Copyright © {new Date().getFullYear()} <Box component="span" sx={{ color: 'action.active' }}>Pavathanya</Box>. All rights reserved.
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.7 }}>
                            <MuiLink href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                                User Terms & Conditions
                            </MuiLink>
                            {' '}
                            |{' '}
                            <MuiLink href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                                Privacy Policy
                            </MuiLink>
                        </Typography>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default Footer;
