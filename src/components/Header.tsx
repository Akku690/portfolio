import styled from 'styled-components';
import { motion } from 'framer-motion';
import React from 'react';
import type { IconType } from 'react-icons';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

interface SocialIconProps {
  Icon: IconType;
  href: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ Icon, href }) => (
  <SocialLink 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -3 }}
  >
    <IconWrapper>
      {Icon({ size: 24 })}
    </IconWrapper>
  </SocialLink>
);

const Header: React.FC = () => {
  return (
    <StyledHeader
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Name>Akanksha Singh</Name>
      <Title>Software Engineer</Title>
      <SocialLinks>
        <SocialIcon 
          Icon={FaLinkedin}
          href="https://linkedin.com/in/akanksha-singh-2780a6253"
        />
        <SocialIcon 
          Icon={FaGithub}
          href="https://github.com/Akku690"
        />
      </SocialLinks>
    </StyledHeader>
  );
};

const StyledHeader = styled(motion.header)`
  padding: 2rem;
  text-align: center;
  margin-bottom: 2rem;
`;

const Name = styled.h1`
  font-size: 3rem;
  margin-bottom: 0.5rem;
  color: var(--secondary);
  font-weight: 700;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  color: var(--light-text);
  margin-bottom: 1rem;
  font-weight: 500;
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
`;

const SocialLink = styled(motion.a)`
  color: var(--light-text);
  font-size: 1.8rem;
  transition: color 0.3s ease;

  &:hover {
    color: var(--secondary);
  }
`;

const IconWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  
  svg {
    width: 1.5em;
    height: 1.5em;
  }
`;

export default Header;