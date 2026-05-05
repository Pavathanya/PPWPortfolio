import React from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Table,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
  TableContainer,
  Divider,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import SectionHeader from '../common/SectionHeader';

const introText =
  'My career goal is to become a professional UI/UX Designer and grow into a highly skilled creative specialist in the IT industry. I am passionate about designing user-friendly, attractive, and meaningful digital products that solve real problems for users. I want to continuously improve my creative, technical, and professional skills so that I can build a successful and meaningful career in the design field.';

const goals = [
  {
    id: 'short',
    timePeriod: 'Short-Term',
    title: 'Short-Term Goals',
    content:
      'In the short term, I plan to successfully complete my degree and further strengthen my design knowledge and practical experience. I want to improve my skills in Figma, wireframing, prototyping, user research, and portfolio presentation. I also plan to develop my communication, presentation, and interview skills so that I can confidently face professional opportunities.\n\nAnother important short-term goal is to update my portfolio with my recent projects and present my work in a more professional and creative way. I also hope to participate in more design-related learning opportunities such as workshops, online courses, and certifications to strengthen both my technical and soft skills.',
  },
  {
    id: 'medium',
    timePeriod: 'Medium-Term',
    title: 'Medium-Term Goals',
    content:
      'In the next few years, I want to work as a UI/UX Designer in a professional company where I can gain industry experience and work on real-world digital products. I want to improve my ability to understand user needs, collaborate effectively with teams, and create strong design solutions through good design practices.\n\nI also want to build a strong professional identity by continuously improving my design process, learning new tools and technologies, and staying updated with current design trends and industry expectations.',
  },
  {
    id: 'long',
    timePeriod: 'Long-Term',
    title: 'Long-Term Goals',
    content:
      'My long-term goal is to become a senior UI/UX professional or creative lead who can contribute to major projects and mentor others. I want to become someone who creates valuable digital experiences and brings innovation to the field. I also hope to continue learning, growing, and adapting so that I can build a successful, stable, and meaningful long-term career in the design industry.',
  },
];

const actionPlanText =
  'To achieve these goals, I will continue improving my technical and creative skills, build a strong and updated portfolio, gain more practical experience through projects and internships, improve my communication and confidence, follow industry trends, and prepare well for interviews and job opportunities. I will also stay committed to continuous learning so that I can grow both personally and professionally.';

const roadmapRows = [
  {
    timePeriod: 'Short-Term',
    careerGoal: 'Complete degree successfully and strengthen foundation in UI/UX design',
    skillsToImprove: 'Figma, wireframing, prototyping, user research, communication, presentation',
    actions: 'Update portfolio, join workshops, complete online courses, improve interview skills',
    expectedOutcome: 'Stronger portfolio, improved confidence, better readiness for internships and job opportunities',
  },
  {
    timePeriod: 'Medium-Term',
    careerGoal: 'Work as a UI/UX Designer and gain industry experience',
    skillsToImprove: 'Collaboration, design thinking, user-centered problem solving, professional communication, modern design tools',
    actions: 'Join a professional company, work on real-world projects, improve design workflow, stay updated with trends',
    expectedOutcome: 'Practical industry experience, stronger professional identity, improved design process',
  },
  {
    timePeriod: 'Long-Term',
    careerGoal: 'Become a senior UI/UX professional or creative lead',
    skillsToImprove: 'Leadership, mentoring, strategic thinking, innovation, advanced design knowledge',
    actions: 'Continue learning, contribute to major projects, guide others, adapt to industry changes',
    expectedOutcome: 'Career growth, leadership opportunities, meaningful contribution to the design industry',
  },
];

const renderParagraphs = (text) =>
  text
    .split(/\n\n+/g)
    .filter(Boolean)
    .map((paragraph, idx) => (
      <Typography
        key={idx}
        variant="body1"
        lineHeight={1.85}
        sx={{ color: 'text.secondary', fontSize: { xs: '0.95rem', md: '1rem' } }}
        paragraph
      >
        {paragraph}
      </Typography>
    ));

const CareerPlanSection = ({ printMode = false }) => {
  const theme = useTheme();
  const accent = theme.palette.action.active;

  return (
    <Paper elevation={0} sx={{ py: printMode ? 0 : 8, bgcolor: printMode ? 'transparent' : undefined }}>
      <Container maxWidth={printMode ? false : 'lg'} disableGutters={printMode}>
        <Box sx={{ mb: { xs: 4, md: 5 } }}>
          <SectionHeader kicker="Career" title="Career Development Plan" accent={accent} gutterBottom={false} />
        </Box>

        <Paper
          variant={printMode ? 'outlined' : 'outlined'}
          elevation={0}
          sx={{
            p: { xs: 2.25, sm: 3, md: 3.5 },
            borderRadius: 3,
            borderColor: 'divider',
            mb: { xs: 3, md: 4 },
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
          }}
        >
          <Typography variant="body1" lineHeight={1.9} sx={{ color: 'text.secondary', fontSize: { xs: '0.98rem', md: '1.05rem' } }}>
            {introText}
          </Typography>
        </Paper>

        <Grid container spacing={{ xs: 2, md: 2.5 }} sx={{ mb: { xs: 3, md: 4 } }}>
          {goals.map((goal) => (
            <Grid key={goal.id} item xs={12} md={printMode ? 12 : 4}>
              <Paper
                elevation={0}
                variant="outlined"
                sx={{
                  p: { xs: 2.25, md: 2.5 },
                  borderRadius: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  pageBreakInside: 'avoid',
                  breakInside: 'avoid',
                }}
              >
                <Box sx={{ mb: 1.25 }}>
                  <Typography
                    variant="overline"
                    sx={{
                      letterSpacing: 1.5,
                      fontWeight: 700,
                      color: 'text.secondary',
                      display: 'block',
                      mb: 0.5,
                    }}
                  >
                    {goal.timePeriod}
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 900, lineHeight: 1.25 }}>
                    {goal.title}
                  </Typography>
                </Box>

                <Box sx={{ flex: 1 }}>{renderParagraphs(goal.content)}</Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Typography variant="h6" sx={{ fontWeight: 900, mb: 1.25 }}>
            Career Roadmap
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.7 }}>
            This roadmap summarizes my goals, the skills I plan to develop, and the actions I will take during each time period.
          </Typography>

          <TableContainer
            component={Paper}
            variant="outlined"
            sx={{
              borderRadius: 3,
              overflow: 'hidden',
              pageBreakInside: 'avoid',
              breakInside: 'avoid',
            }}
          >
            <Table size={printMode ? 'small' : 'medium'} aria-label="Career development roadmap">
              <TableHead>
                <TableRow sx={{ bgcolor: 'action.hover' }}>
                  <TableCell sx={{ fontWeight: 900, width: 130 }}>Time Period</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Career Goal</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Skills to Improve</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Actions</TableCell>
                  <TableCell sx={{ fontWeight: 900 }}>Expected Outcome</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {roadmapRows.map((row) => (
                  <TableRow key={row.timePeriod} sx={{ verticalAlign: 'top' }}>
                    <TableCell sx={{ fontWeight: 800 }}>{row.timePeriod}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{row.careerGoal}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{row.skillsToImprove}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{row.actions}</TableCell>
                    <TableCell sx={{ color: 'text.secondary', lineHeight: 1.65 }}>{row.expectedOutcome}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: 3,
            border: '2px solid',
            borderColor: accent,
            bgcolor: 'background.paper',
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>
            Action Plan
          </Typography>
          <Divider sx={{ mb: 1.5, borderColor: 'divider' }} />
          <Typography variant="body1" lineHeight={1.9} sx={{ color: 'text.secondary', fontSize: { xs: '0.98rem', md: '1.05rem' } }}>
            {actionPlanText}
          </Typography>
        </Paper>
      </Container>
    </Paper>
  );
};

export default CareerPlanSection;
