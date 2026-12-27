import React from 'react'
import styled, { keyframes } from 'styled-components'

const enter = keyframes`
    from {
        opacity: 0;
        transform: translateY(18px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`

const Card = styled.article`
    width: 100%;
    height: 100%;
    min-width: 0;
    padding: clamp(20px, 3vw, 30px);
    display: flex;
    flex-direction: column;
    gap: 20px;
    border: 1px solid ${({ theme }) => `${theme.primary}66`};
    border-radius: 20px;
    background: ${({ theme }) => theme.card};
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
    animation: ${enter} 550ms ease-out both;
    animation-delay: ${({ $index }) => `${$index * 120}ms`};
    transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;

    &:hover {
        transform: translateY(-5px);
        border-color: ${({ theme }) => theme.primary};
        box-shadow: 0 18px 38px rgba(0, 0, 0, 0.24);
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
        transition: none;

        &:hover {
            transform: none;
        }
    }
`

const Header = styled.header`
    display: flex;
    flex-direction: column;
    gap: 6px;
`

const Role = styled.h3`
    margin: 0;
    color: ${({ theme }) => theme.text_primary};
    font-size: clamp(20px, 2.2vw, 24px);
    line-height: 1.3;
`

const Company = styled.div`
    color: ${({ theme }) => theme.primary};
    font-size: 15px;
    font-weight: 600;
    line-height: 1.5;
`

const Date = styled.div`
    color: ${({ theme }) => theme.text_secondary};
    font-size: 13px;
    line-height: 1.5;
`

const Highlights = styled.ul`
    display: grid;
    gap: 10px;
    margin: 0;
    padding: 0;
    color: ${({ theme }) => theme.text_primary};
    font-size: 14px;
    line-height: 1.65;
    list-style: none;
`

const Highlight = styled.li`
    display: grid;
    grid-template-columns: 8px minmax(0, 1fr);
    gap: 10px;
    align-items: start;

    &::before {
        content: "";
        width: 7px;
        height: 7px;
        margin-top: 8px;
        border-radius: 50%;
        background: ${({ theme }) => theme.primary};
        box-shadow: 0 0 10px ${({ theme }) => `${theme.primary}99`};
    }
`

const Skills = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: auto;
`

const Skill = styled.span`
    padding: 5px 10px;
    border: 1px solid ${({ theme }) => `${theme.primary}66`};
    border-radius: 999px;
    color: ${({ theme }) => theme.text_primary};
    background: ${({ theme }) => `${theme.primary}14`};
    font-size: 12px;
    line-height: 1.3;
`

const ExperienceCard = ({ experience, index }) => (
    <Card $index={index}>
        <Header>
            <Role>{experience.role}</Role>
            <Company>{experience.company}</Company>
            <Date>{experience.date}</Date>
        </Header>
        <Highlights>
            {experience.highlights.map((highlight) => (
                <Highlight key={highlight}>{highlight}</Highlight>
            ))}
        </Highlights>
        <Skills aria-label="Technologies used">
            {experience.skills.map((skill) => (
                <Skill key={skill}>{skill}</Skill>
            ))}
        </Skills>
    </Card>
)

export default ExperienceCard
