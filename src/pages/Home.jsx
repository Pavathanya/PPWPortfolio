import React from 'react';
import { Box, Typography, Container, Button, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import ResumePDF from '../assets/Pavathanya Manoharan.pdf';
import ProfileImage from '../assets/images/Pava.png';
import AboutSection from '../components/sections/AboutSection';
import ReflectiveJournalSection from '../components/sections/ReflectiveJournalSection';
import CareerPlanSection from '../components/sections/CareerPlanSection';
import CVSection from '../components/sections/CVSection';
import CertificatesSection from '../components/sections/CertificatesSection';

const Home = () => {
    const scrollMarginTop = 'calc(var(--navbar-height, 76px) + 16px)';

    // Scroll to Projects inside the CV section
    const handleViewPortfolio = () => {
        const element = document.getElementById('cv-projects');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <Box>
            {/* HOME */}
            <Box
                id="home"
                sx={{
                    scrollMarginTop,
                bgcolor: 'primary.main',
                minHeight: { xs: '75vh', md: '82vh' }, // Tighter
                display: 'flex',
                alignItems: 'center',
                pt: { xs: 9, md: 0 },
                pb: { xs: 5, md: 0 },
                position: 'relative',
                overflow: 'hidden'
                }}
            >
                {/* Abstract Background Elements */}
                <Box
                    component={motion.div}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                    sx={{
                        position: 'absolute',
                        top: -100,
                        right: -100,
                        width: 600,
                        height: 600,
                        borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
                        bgcolor: 'rgba(212, 175, 55, 0.05)', // Very subtle gold
                        filter: 'blur(80px)',
                        zIndex: 0
                    }}
                />

                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                    <Grid container spacing={5} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Box
                                component={motion.div}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            >
                                <Typography
                                    variant="overline"
                                    sx={{
                                        fontWeight: 600,
                                        letterSpacing: 3,
                                        color: 'action.active', // Gold accent
                                        display: 'block',
                                        mb: 1.5
                                    }}
                                >
                                    PAVATHANYA MANOHARAN
                                </Typography>
                                <Typography
                                    variant="h1"
                                    sx={{
                                        fontWeight: 800,
                                        mb: 2.5,
                                        color: 'secondary.main',
                                        lineHeight: 1.1,
                                        fontSize: { xs: '2.5rem', md: '4rem' }
                                    }}
                                >
                                    Designing <Box component="span" sx={{ fontStyle: 'italic', fontWeight: 300 }}>intuitive</Box> digital experiences.
                                </Typography>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        color: 'text.secondary',
                                        fontWeight: 300,
                                        mb: 4,
                                        maxWidth: '550px',
                                        lineHeight: 1.8,
                                        fontSize: { xs: '1.1rem', md: '1.25rem' }
                                    }}
                                >
                                    I’m an Associate UI/UX Designer turning complex problems into simple, elegant, and human-centered design solutions.
                                </Typography>

                                <Box sx={{ display: 'flex', gap: 2 }}>
                                    <Button
                                        variant="contained"
                                        size="large"
                                        color="primary"
                                        onClick={handleViewPortfolio}
                                        sx={{
                                            py: 1.5, px: 4,
                                            fontSize: '1rem'
                                        }}
                                    >
                                        View Projects
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        size="large"
                                        color="primary"
                                        href={ResumePDF}
                                        download="Pavathanya_Manoharan_Resume.pdf"
                                        sx={{
                                            py: 1.5, px: 4,
                                            borderWidth: 2,
                                            fontSize: '1rem',
                                            '&:hover': { borderWidth: 2 }
                                        }}
                                    >
                                        Download CV
                                    </Button>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Box
                                component={motion.div}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1, delay: 0.2 }}
                                sx={{
                                    position: 'relative',
                                    display: 'flex',
                                    justifyContent: { xs: 'center', md: 'flex-end' }
                                }}
                            >
                                {/* Floating Image Container */}
                                <Box
                                    component={motion.div}
                                    animate={{ y: [0, -20, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    sx={{
                                        width: { xs: 300, md: 450 },
                                        height: { xs: 380, md: 550 },
                                        borderRadius: { xs: '160px 160px 20px 20px', md: '240px 240px 20px 20px' }, // Arch shape
                                        overflow: 'hidden',
                                        boxShadow: '0 40px 80px rgba(0,0,0,0.1)',
                                        position: 'relative',
                                        zIndex: 2,
                                        bgcolor: 'background.paper'
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={ProfileImage}
                                        alt="Pavathanya Manoharan"
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                        }}
                                    />
                                </Box>

                                {/* Decorative Circle Behind */}
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        bottom: 40,
                                        right: { xs: 10, md: -40 },
                                        width: 200,
                                        height: 200,
                                        borderRadius: '50%',
                                        border: '1px solid',
                                        borderColor: 'action.active',
                                        opacity: 0.3,
                                        zIndex: 0
                                    }}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* ABOUT */}
            <Box id="about" sx={{ scrollMarginTop }}>
                <AboutSection />
            </Box>

            {/* REFLECTIVE JOURNAL */}
            <Box id="reflective" sx={{ scrollMarginTop }}>
                <ReflectiveJournalSection />
            </Box>

            {/* CAREER PLAN */}
            <Box id="career" sx={{ scrollMarginTop, bgcolor: '#FAFAFA' }}>
                <CareerPlanSection />
            </Box>

            {/* CV */}
            <Box id="cv" sx={{ scrollMarginTop }}>
                <CVSection />
            </Box>

            {/* CERTIFICATES */}
            <Box id="certificates" sx={{ scrollMarginTop, bgcolor: '#FAFAFA' }}>
                <CertificatesSection />
            </Box>
        </Box>
    );
};

export default Home;
