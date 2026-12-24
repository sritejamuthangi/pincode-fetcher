import React from 'react';
import styled from 'styled-components';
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

// Same file as the browser-tab icon, so the logo looks the same everywhere.
const Logo = styled.img`
  display: block;
  width: 56px;
  height: 56px;
  margin: 0 auto;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(79, 70, 229, 0.3);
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
        <Logo src={`${process.env.PUBLIC_URL}/favicon.svg`} alt="" />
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
