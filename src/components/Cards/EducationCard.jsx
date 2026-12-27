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
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 28px;
    width: 100%;
    min-width: 0;
    min-height: 220px;
    padding: clamp(22px, 3vw, 32px);
    overflow: hidden;
    border: 1px solid ${({ theme }) => `${theme.primary}66`};
    border-radius: 20px;
    background: ${({ theme }) => theme.card};
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
    animation: ${enter} 550ms ease-out both;
    animation-delay: ${({ $index }) => `${$index * 120}ms`};
    transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;

    &::before {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        content: "";
        background: linear-gradient(90deg, ${({ theme }) => theme.primary}, #d64de8);
    }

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

const Degree = styled.h3`
    margin: 0 0 10px;
    color: ${({ theme }) => theme.text_primary};
    font-size: clamp(18px, 2vw, 22px);
    line-height: 1.4;
`

const School = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.text_secondary};
    font-size: 15px;
    line-height: 1.6;
`

const Details = styled.div`
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
`

const Date = styled.span`
    color: ${({ theme }) => theme.text_secondary};
    font-size: 13px;
`

const Grade = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-items: flex-end;
    color: ${({ theme }) => theme.primary};
    font-size: 22px;
    font-weight: 700;
    white-space: nowrap;

    span {
        color: ${({ theme }) => theme.text_secondary};
        font-size: 11px;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }
`

const EducationCard = ({ education, index }) => (
    <Card $index={index}>
        <div>
            <Degree>{education.degree}</Degree>
            <School>{education.school}</School>
        </div>
        <Details>
            <Date>{education.date}</Date>
            <Grade>
                {education.grade}
                <span>Result</span>
            </Grade>
        </Details>
    </Card>
)

export default EducationCard
