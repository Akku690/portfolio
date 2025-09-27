import styled from 'styled-components';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: "A Social Media Website for Kids",
      description: "A kid friendly social media web application for kids where they can easily learn, grow and explore the social world safely. It performs all the basic functionalities like user can upload Posts, have their personal profile page, message connections by adding them in their friend list.",
      technologies: "JAVA Servlets, JSP, JSTL, Apache Tomcat Server, JDBC, MySQL, HTML, CSS",
      environment: "Windows 11, Eclipse"
    },
    {
      title: "Accident Detection Analysis Model",
      description: "Engineered a web-based system leveraging public security cameras and GPS data to enhance traffic safety insights by 25%. Developed Python scripts for data visualization, enhancing team reporting capabilities. Implemented Flask to streamline web service architecture, reducing response time by 25% for 5,000 daily users.",
      technologies: "Python, Flask, Data Visualization",
      environment: "Public security cameras, GPS data, ANPR cameras"
    },
    {
      title: "Catch the Falling Objects Game",
      description: "An interactive JavaScript-based game where players control a basket to catch falling objects (balloons). Features include dynamic scoring, Mouse controlled basket movement, increasing difficulty, and collision detection.",
      technologies: "HTML, CSS, JavaScript",
      environment: "Web Browser"
    }
  ];

  return (
    <StyledProjects
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <SectionTitle>Projects</SectionTitle>
      <ProjectsGrid>
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ProjectTitle>{project.title}</ProjectTitle>
            <ProjectDescription>{project.description}</ProjectDescription>
            <TechStack>
              <Label>Technologies:</Label>
              <Content>{project.technologies}</Content>
            </TechStack>
            <Environment>
              <Label>Environment:</Label>
              <Content>{project.environment}</Content>
            </Environment>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </StyledProjects>
  );
};

const StyledProjects = styled(motion.section)`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: var(--secondary);
  text-align: center;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const ProjectCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const ProjectTitle = styled.h3`
  color: var(--secondary);
  margin-bottom: 1rem;
  font-size: 1.3rem;
`;

const ProjectDescription = styled.p`
  color: var(--light-text);
  margin-bottom: 1rem;
  line-height: 1.6;
`;

const TechStack = styled.div`
  margin-bottom: 0.8rem;
`;

const Environment = styled.div`
  margin-bottom: 0.5rem;
`;

const Label = styled.span`
  color: var(--secondary);
  font-weight: bold;
  margin-right: 0.5rem;
`;

const Content = styled.span`
  color: var(--text);
`;

export default Projects;