import styled from 'styled-components';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <StyledAbout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <SectionTitle>About Me</SectionTitle>
      <Description>
        Passionate and dedicated software engineer with a solid grasp of web development and cloud engineering. 
        Armed with a comprehensive understanding of computer science, I exhibit strong skills in both 
        problem-solving and coding.
      </Description>
      
      <SkillsSection>
        <h3>Technical Competencies</h3>
        <SkillsGrid>
          <SkillItem>
            <SkillTitle>Design Tools</SkillTitle>
            <SkillContent>Figma</SkillContent>
          </SkillItem>
          <SkillItem>
            <SkillTitle>Programming Languages</SkillTitle>
            <SkillContent>Python, C++, SQL</SkillContent>
          </SkillItem>
          <SkillItem>
            <SkillTitle>Cloud Technologies</SkillTitle>
            <SkillContent>AWS S3, EC2</SkillContent>
          </SkillItem>
          <SkillItem>
            <SkillTitle>Web Technologies</SkillTitle>
            <SkillContent>HTML, CSS, JavaScript, React</SkillContent>
          </SkillItem>
          <SkillItem>
            <SkillTitle>Development Tools</SkillTitle>
            <SkillContent>Git</SkillContent>
          </SkillItem>
        </SkillsGrid>
      </SkillsSection>

      <Education>
        <h3>Education</h3>
        <EducationItem>
          <Degree>Bachelors in Computer Science Engineering</Degree>
          <Institution>Chandigarh University, Gharuan</Institution>
          <Period>2022-2026 | CGPA: 6.94</Period>
        </EducationItem>
        <EducationItem>
          <Degree>Intermediate (CBSE)</Degree>
          <Institution>Gyandeep Academy</Institution>
          <Period>2020-2021 | Percentage: 75%</Period>
        </EducationItem>
        <EducationItem>
          <Degree>Matriculation (CBSE)</Degree>
          <Institution>Gyandeep Academy</Institution>
          <Period>2018-2019 | Percentage: 88%</Period>
        </EducationItem>
      </Education>
    </StyledAbout>
  );
};

const StyledAbout = styled(motion.section)`
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: var(--secondary);
  text-align: center;
`;

const Description = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  text-align: center;
`;

const SkillsSection = styled.div`
  margin: 2rem 0;
  
  h3 {
    color: var(--light-text);
    margin-bottom: 1rem;
    text-align: center;
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
`;

const SkillItem = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 1rem;
  border-radius: 8px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const SkillTitle = styled.h4`
  color: var(--secondary);
  margin-bottom: 0.5rem;
`;

const SkillContent = styled.p`
  color: var(--light-text);
`;

const Education = styled.div`
  margin-top: 3rem;
  
  h3 {
    color: var(--light-text);
    margin-bottom: 1.5rem;
    text-align: center;
  }
`;

const EducationItem = styled.div`
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Degree = styled.h4`
  color: var(--secondary);
  margin-bottom: 0.5rem;
`;

const Institution = styled.p`
  color: var(--light-text);
  margin-bottom: 0.3rem;
`;

const Period = styled.p`
  color: var(--text);
  font-size: 0.9rem;
`;

export default About;