import React from 'react'
import styled from 'styled-components'
import ExperienceCard from '../Cards/ExperienceCard'
import { experiences } from '../../data/constants'

const Container = styled.section`
    display: flex;
    justify-content: center;
    padding: 48px 24px 72px;
    scroll-margin-top: 88px;
`

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    width: 100%;
    max-width: 1120px;
`

const Heading = styled.header`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    text-align: center;
`

const Title = styled.h2`
    margin: 0;
    color: ${({ theme }) => theme.text_primary};
    font-size: clamp(32px, 5vw, 42px);
    font-weight: 700;
`

const Desc = styled.p`
    max-width: 620px;
    margin: 0;
    color: ${({ theme }) => theme.text_secondary};
    font-size: clamp(15px, 2vw, 18px);
    line-height: 1.7;
`

const ExperienceGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    width: 100%;

    @media (max-width: 760px) {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
    }
`

const Experience = () => (
    <Container id="experience" aria-labelledby="experience-title">
        <Wrapper>
            <Heading>
                <Title id="experience-title">Professional Experience</Title>
                <Desc>My recent roles, responsibilities, and the work I have contributed to.</Desc>
            </Heading>
            <ExperienceGrid>
                {experiences.map((experience, index) => (
                    <ExperienceCard
                        key={`${experience.company}-${experience.role}`}
                        experience={experience}
                        index={index}
                    />
                ))}
            </ExperienceGrid>
        </Wrapper>
    </Container>
)

export default Experience
