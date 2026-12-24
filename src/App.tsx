import React from 'react';
import styled from 'styled-components';
import { FiMapPin } from 'react-icons/fi';
import PincodeInput from './components/PincodeInput';
import PincodeDisplay from './components/PincodeDisplay';
import usePincode from './hooks/usePincode';

const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 16px 24px;
`;

const Header = styled.header`
  margin-bottom: 24px;
  text-align: center;
`;

const Logo = styled.div`
  display: inline-flex;
  padding: 12px;
  font-size: 1.75rem;
  color: var(--color-primary);
  background: var(--color-primary-light);
  border-radius: 16px;
`;

const Title = styled.h1`
  margin: 12px 0 8px;
  font-size: 2rem;
`;

const Subtitle = styled.p`
  margin: 0;
  color: var(--color-muted);
`;

const Main = styled.main`
  flex: 1;
`;

const Footer = styled.footer`
  margin-top: 40px;
  font-size: 0.8rem;
  text-align: center;
  color: var(--color-muted);

  a {
    color: inherit;
  }
`;

const App: React.FC = () => {
  const { results, query, loading, error, search } = usePincode();

  return (
    <Page>
      <Header>
        <Logo>
          <FiMapPin aria-hidden />
        </Logo>
        <Title>Pincode Fetcher</Title>
        <Subtitle>
          Search any Indian PIN code, US ZIP code or address, then open it in Google Maps.
        </Subtitle>
      </Header>

      <Main>
        <PincodeInput onSearch={search} />
        <PincodeDisplay results={results} query={query} loading={loading} error={error} />
      </Main>

      <Footer>
        Data from{' '}
        <a href="https://www.postalpincode.in" target="_blank" rel="noopener noreferrer">
          India Post (postalpincode.in)
        </a>{' '}
        and{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
          © OpenStreetMap contributors
        </a>
      </Footer>
    </Page>
  );
};

export default App;
