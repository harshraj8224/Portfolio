
import React from 'react';

const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-16 h-16">{children}</div>
);

const SocialIconWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-8 h-8">{children}</div>
);

export const ReactIcon: React.FC = () => (
  <IconWrapper>
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="2"></circle>
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path>
    </svg>
  </IconWrapper>
);

export const TypescriptIcon: React.FC = () => (
  <IconWrapper>
    <svg fill="currentColor" viewBox="0 0 24 24">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-2.196-.82 1.42 16.076 7.21.05L19.5 4.072H4.493l.58 6.512 2.458-.934.33-3.71h8.25l-.94 10.53-3.24.03-.13-1.488 2.053-.78-.13-1.49-4.22.06z"/>
    </svg>
  </IconWrapper>
);


export const NodeIcon: React.FC = () => (
  <IconWrapper>
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M17.5 13.5c1.4-1.4 1.4-3.6 0-5s-3.6-1.4-5 0l-7 7c-1.4 1.4-1.4 3.6 0 5s3.6 1.4 5 0l2-2m5-9c1.4-1.4 1.4-3.6 0-5s-3.6-1.4-5 0l-7 7c-1.4 1.4-1.4 3.6 0 5s3.6 1.4 5 0l2-2" />
    </svg>
  </IconWrapper>
);

export const DatabaseIcon: React.FC = () => (
  <IconWrapper>
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
    </svg>
  </IconWrapper>
);

export const FigmaIcon: React.FC = () => (
  <IconWrapper>
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path>
      <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path>
      <path d="M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0z"></path>
    </svg>
  </IconWrapper>
);

export const CloudIcon: React.FC = () => (
  <IconWrapper>
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
    </svg>
  </IconWrapper>
);

export const CodeIcon: React.FC = () => (
  <IconWrapper>
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  </IconWrapper>
);

export const GithubIcon: React.FC = () => (
  <SocialIconWrapper>
    <svg fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  </SocialIconWrapper>
);

export const LinkedInIcon: React.FC = () => (
  <SocialIconWrapper>
    <svg fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.713c-.966 0-1.75-.785-1.75-1.75s.784-1.75 1.75-1.75 1.75.785 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.713h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  </SocialIconWrapper>
);

export const MailIcon: React.FC = () => (
  <SocialIconWrapper>
    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
      <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
  </SocialIconWrapper>
);

export const ExternalLinkIcon: React.FC<{className?: string}> = ({className}) => (
    <svg className={`w-4 h-4 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
    </svg>
);
