import React from 'react';
import styled, { keyframes } from 'styled-components';
import { FiAlertCircle, FiExternalLink } from 'react-icons/fi';
import { Place } from '../api';

interface PincodeDisplayProps {
  results: Place[];
  query: string;
  loading: boolean;
  error: string | null;
}

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(6px);
  }
`;

const Section = styled.section`
  margin-top: 24px;
`;

const Status = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
  color: var(--color-muted);

  &:empty {
    margin: 0;
  }
`;

const Spinner = styled.span`
  width: 18px;
  height: 18px;
  border: 2px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

const ErrorMessage = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 12px 16px;
  color: var(--color-error);
  background: var(--color-error-light);
  border-radius: 8px;
`;

const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Card = styled.li`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition: border-color 0.15s, box-shadow 0.15s;
  animation: ${fadeIn} 0.25s ease-out;

  &:hover,
  &:focus-within {
    border-color: var(--color-primary);
    box-shadow: 0 6px 16px rgba(79, 70, 229, 0.15);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Name = styled.h3`
  margin: 0;
  font-size: 1.05rem;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Tag = styled.span`
  padding: 2px 8px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-light);
  border-radius: 999px;
`;

const Address = styled.p`
  margin: 0;
  font-size: 0.9rem;
  color: var(--color-muted);
`;

// The link stretches over the whole card, so clicking anywhere on the card opens the map.
const MapLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: auto;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
`;

const PincodeDisplay: React.FC<PincodeDisplayProps> = ({ results, query, loading, error }) => {
  let status: React.ReactNode = null;
  if (loading) {
    status = (
      <>
        <Spinner aria-hidden /> Searching…
      </>
    );
  } else if (results.length > 0) {
    status = `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query}”`;
  }

  return (
    <Section>
      <Status role="status">{status}</Status>

      {error && (
        <ErrorMessage role="alert">
          <FiAlertCircle aria-hidden /> {error}
        </ErrorMessage>
      )}

      {results.length > 0 && (
        <List>
          {results.map((place) => (
            <Card key={place.id}>
              <Name>{place.name}</Name>
              {place.tags.length > 0 && (
                <Tags>
                  {place.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </Tags>
              )}
              {place.address && <Address>{place.address}</Address>}
              <MapLink
                href={place.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${place.name} – Open in Google Maps`}
              >
                Open in Google Maps <FiExternalLink aria-hidden />
              </MapLink>
            </Card>
          ))}
        </List>
      )}
    </Section>
  );
};

export default PincodeDisplay;
