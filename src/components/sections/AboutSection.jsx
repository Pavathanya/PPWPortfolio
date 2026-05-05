import React from 'react';
import { Box, Typography, Container, Grid, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import ProfileImage from '../../assets/images/About.png';
import SectionHeader from '../common/SectionHeader';

const AboutSection = ({ printMode = false }) => {
    if (printMode) {
        return (
            <Container maxWidth={false} disableGutters sx={{ py: 0 }}>
                <SectionHeader kicker="About" title="Driven by curiosity, grounded in empathy." sx={{ mb: 2 }} />
                <Typography variant="body1" paragraph lineHeight={1.8} sx={{ fontSize: '1rem', color: 'text.secondary', m: 0, mb: 3 }}>
                    I am an Associate UI/UX Designer and an Information Technology undergraduate at SLIIT, with one year of professional experience at Infinotech. I specialize in transforming complex problems into simple, elegant solutions.
                </Typography>
            </Container>
        );
    }

    return (
        <Box sx={{ py: { xs: 6, md: 7 } }}>
            {/* intro section */}
            <Container maxWidth="lg" sx={{ mb: 0 }}>
                <Grid container spacing={{ xs: 3, md: 4 }} alignItems="center">
                    <Grid item xs={12} md={5}>
                        <Box
                            component={motion.div}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            sx={{ position: 'relative' }}
                        >
                            <Box
                                sx={{
                                    width: '100%',
                                    paddingTop: '120%',
                                    borderRadius: '200px 200px 20px 20px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.1)',
                                    bgcolor: 'background.default',
                                }}
                            >
                                <Avatar
                                    src={ProfileImage}
                                    variant="square"
                                    sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                />
                            </Box>
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: -30,
                                    left: -30,
                                    width: 120,
                                    height: 120,
                                    borderRadius: '50%',
                                    bgcolor: 'primary.dark',
                                    zIndex: -1,
                                    opacity: 0.5,
                                }}
                            />
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={7}>
                        <Box
                            component={motion.div}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <SectionHeader kicker="About" title="Driven by curiosity, grounded in empathy." sx={{ mb: 2 }} />
                            <Typography variant="body1" paragraph lineHeight={1.8} sx={{ fontSize: '1.1rem', color: 'text.secondary' }}>
                                I am an Associate UI/UX Designer and an Information Technology undergraduate at Sri Lanka Institute of Information Technology (SLIIT), with one year of professional experience at Infinotech. I am currently working as a freelance UI/UX Designer, creating intuitive, user-centered digital experiences.

                                With a strong foundation in both design and technology, I specialize in transforming complex problems into simple, elegant solutions. I approach every project with curiosity, empathy, and a commitment to continuous learning, ensuring that each design balances user needs with practical and scalable solutions.
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default AboutSection;
