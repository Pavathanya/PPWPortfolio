import React, { useRef } from 'react';
import { Container, Box, Typography, Button, Divider } from '@mui/material';
import AboutSection from '../components/sections/AboutSection';
import ReflectiveJournalSection from '../components/sections/ReflectiveJournalSection';
import CareerPlanSection from '../components/sections/CareerPlanSection';
import CVSection from '../components/sections/CVSection';
import profile from '../data/profile';
import CertificatesSection from '../components/sections/CertificatesSection';
import '../print.css';

const PrintView = () => {
  const printRef = useRef();

  const handlePrint = () => {
    window.print();
  };

  return (
    <Box className="print-root" sx={{ bgcolor: 'background.default', color: 'text.primary', py: { xs: 2, md: 4 } }}>
      <Container className="print-container" maxWidth="lg" ref={printRef}>
        <Box className="print-oneHeader" sx={{ mb: { xs: 2.5, md: 3 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1.1 }}>
                {profile.name}
              </Typography>
              <Typography sx={{ color: 'text.secondary', mt: 0.5 }}>
                {profile.institute} • {profile.studentId}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {new Date().toLocaleDateString()}
              </Typography>
            </Box>

            <Box className="print-actions">
              <Button variant="contained" onClick={handlePrint}>
                Download Portfolio PDF
              </Button>
            </Box>
          </Box>
          <Divider sx={{ mt: 2.25 }} />
        </Box>

        <Box className="print-oneSections" sx={{ display: 'grid', gap: { xs: 4, md: 6 } }}>
          <AboutSection printMode />
          <ReflectiveJournalSection printMode />
          <CareerPlanSection printMode />
          <CVSection printMode />
          <CertificatesSection printMode />
        </Box>
      </Container>
    </Box>
  );
};

export default PrintView;
